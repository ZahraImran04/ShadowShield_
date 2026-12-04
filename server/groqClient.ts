import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

export class MissingApiKeyError extends Error {
  status = 503;

  constructor() {
    super('No AI API key is configured. Please ensure GEMINI_API_KEY or GROQ_API_KEY is available in your environment or Secrets.');
    this.name = 'MissingApiKeyError';
  }
}

export function getApiKey(): { type: 'gemini' | 'groq'; key: string } {
  const geminiKey = process.env.GEMINI_API_KEY || (process.env.API_KEY?.startsWith('AIza') ? process.env.API_KEY : '');
  if (geminiKey) {
    return { type: 'gemini', key: geminiKey };
  }
  const groqKey = process.env.GROQ_API_KEY || process.env.API_KEY;
  if (groqKey) {
    return { type: 'groq', key: groqKey };
  }
  throw new MissingApiKeyError();
}

export async function callGroqChat(params: {
  systemInstruction?: string;
  prompt: string;
  jsonMode?: boolean;
  vision?: { imageBase64: string; mimeType: string };
  model?: string;
  timeoutMs?: number;
}): Promise<string> {
  const auth = getApiKey();
  const timeoutMs = params.timeoutMs ?? 30000;

  if (auth.type === 'gemini') {
    const ai = new GoogleGenAI({ apiKey: auth.key });
    const parts: Array<any> = [];

    if (params.vision) {
      let base64Data = params.vision.imageBase64;
      if (base64Data.startsWith('data:')) {
        const commaIdx = base64Data.indexOf(',');
        if (commaIdx !== -1) {
          base64Data = base64Data.slice(commaIdx + 1);
        }
      }
      parts.push({
        inlineData: {
          data: base64Data,
          mimeType: params.vision.mimeType === 'image/jpg' ? 'image/jpeg' : params.vision.mimeType,
        },
      });
    }
    parts.push({ text: params.prompt });

    const candidateGeminiModels = [
      params.model && !params.model.includes('llama') ? params.model : 'models/gemini-3.5-flash-lite',
      'models/gemini-3.5-flash-lite',
    ];
    const uniqueModels = Array.from(new Set(candidateGeminiModels));

    let lastError: unknown;
    for (const m of uniqueModels) {
      let attempts = 0;
      const maxAttempts = 2;
      while (attempts < maxAttempts) {
        attempts++;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);

        try {
          const response = await ai.models.generateContent({
            model: m,
            contents: parts,
            config: {
              ...(params.systemInstruction ? { systemInstruction: params.systemInstruction } : {}),
              ...(params.jsonMode ? { responseMimeType: 'application/json' } : {}),
            },
          });
          clearTimeout(timer);
          const text = response.text;
          if (typeof text !== 'string') {
            throw new Error('Gemini API returned empty response.');
          }
          return text;
        } catch (err: any) {
          clearTimeout(timer);
          lastError = err;
          const errStr = String(err?.message || err);
          if (errStr.includes('503') || errStr.includes('UNAVAILABLE') || errStr.includes('high demand') || errStr.includes('overloaded')) {
            if (attempts < maxAttempts) {
              await new Promise((resolve) => setTimeout(resolve, 1500 * attempts));
              continue;
            }
          }
          if (errStr.includes('404') || errStr.includes('NOT_FOUND') || errStr.includes('no longer available')) {
            break;
          }
          if (attempts >= maxAttempts) {
            break;
          }
        }
      }
    }
    throw lastError || new Error('All available Gemini models are currently experiencing high demand or unavailable. Please try again in a moment.');
  } else {
    // Groq implementation
    const apiKey = auth.key;
    const candidateModels: string[] = [];
    if (params.model) candidateModels.push(params.model);
    if (params.vision) {
      candidateModels.push('meta-llama/llama-4-scout-17b-16e-instruct', 'llama-3.2-90b-vision-preview');
    } else {
      candidateModels.push('llama-3.3-70b-versatile', 'llama-3.1-8b-instant');
    }

    const messages: Array<{ role: string; content: string | Array<Record<string, unknown>> }> = [];
    if (params.systemInstruction) {
      messages.push({ role: 'system', content: params.systemInstruction });
    }

    if (params.vision) {
      let base64Data = params.vision.imageBase64;
      if (base64Data.startsWith('data:')) {
        const commaIdx = base64Data.indexOf(',');
        if (commaIdx !== -1) base64Data = base64Data.slice(commaIdx + 1);
      }
      messages.push({
        role: 'user',
        content: [
          { type: 'text', text: params.prompt },
          { type: 'image_url', image_url: { url: `data:${params.vision.mimeType};base64,${base64Data}` } },
        ],
      });
    } else {
      messages.push({ role: 'user', content: params.prompt });
    }

    let lastError: unknown;
    for (const model of candidateModels) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            messages,
            ...(params.jsonMode ? { response_format: { type: 'json_object' } } : {}),
          }),
          signal: controller.signal,
        });

        clearTimeout(timer);
        const data = (await response.json().catch(() => ({}))) as {
          choices?: Array<{ message?: { content?: string } }>;
          error?: { message?: string };
        };

        if (!response.ok || data.error) {
          lastError = new Error(data.error?.message || `Groq API error ${response.status}`);
          continue;
        }

        const content = data.choices?.[0]?.message?.content;
        if (typeof content !== 'string') {
          lastError = new Error('Groq returned empty response.');
          continue;
        }
        return content;
      } catch (err) {
        clearTimeout(timer);
        lastError = err;
      }
    }
    throw lastError || new Error('Groq API call failed.');
  }
}

export async function callGroqJson<T>(params: {
  systemInstruction?: string;
  prompt: string;
  vision?: { imageBase64: string; mimeType: string };
  model?: string;
  timeoutMs?: number;
}): Promise<T> {
  const text = await callGroqChat({
    ...params,
    jsonMode: true,
  });

  let cleanText = text.trim();
  if (cleanText.startsWith('```json')) {
    cleanText = cleanText.slice(7);
  } else if (cleanText.startsWith('```')) {
    cleanText = cleanText.slice(3);
  }
  if (cleanText.endsWith('```')) {
    cleanText = cleanText.slice(0, -3);
  }
  cleanText = cleanText.trim();

  try {
    return JSON.parse(cleanText) as T;
  } catch (err) {
    throw new Error(`Failed to parse AI JSON response: ${(err as Error).message}\nRaw text: ${text.slice(0, 300)}`);
  }
}

export function formatGroqErrorMessage(error: unknown): { status: number; message: string } {
  if (error instanceof MissingApiKeyError) {
    return { status: 503, message: error.message };
  }
  if (!(error instanceof Error)) {
    return { status: 500, message: 'An unexpected AI service error occurred.' };
  }
  const msg = error.message;
  if (msg.includes('api key') || msg.includes('Unauthorized') || msg.includes('401') || msg.includes('API_KEY_INVALID')) {
    return { status: 401, message: 'Invalid API key. Please check your API key in Settings > Secrets.' };
  }
  if (msg.includes('timed out')) {
    return { status: 504, message: 'AI request timed out. Please try again.' };
  }
  return { status: 500, message: msg };
}

export { MissingApiKeyError as MissingGroqKeyError };
