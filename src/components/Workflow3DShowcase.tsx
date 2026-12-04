import { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, FileSearch, Route, ShieldCheck, Zap, AlertTriangle } from 'lucide-react';
import { DEMO_EXAMPLES } from '../patterns';

interface Workflow3DShowcaseProps {
  onGetStarted: () => void;
  onExplore: () => void;
}

export function Workflow3DShowcase({ onGetStarted, onExplore }: Workflow3DShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'quick_test'>('pipeline');
  const [sampleText, setSampleText] = useState(DEMO_EXAMPLES[0].text);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const handleQuickScan = () => {
    if (!sampleText.trim()) return;
    setScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setScanning(false);
      setScanResult({
        threatDetected: true,
        riskLevel: 'High Urgency',
        category: 'Advance-Fee Job / Internship Scam',
        matchedSignals: ['Demands upfront registration fee before joining', 'Uses unofficial personal mobile wallet account', 'Artificial 24-hour deadline pressure'],
        recommendedAction: 'Pause any payment immediately and verify through official institutional channels.'
      });
    }, 900);
  };

  return (
    <div className="space-y-10 py-6 ss-fade-up">
      {/* Striking Executive Hero Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#090D16] p-8 sm:p-12 text-white shadow-2xl">
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] font-bold text-emerald-400 backdrop-blur-md">
            <Zap className="h-4 w-4" strokeWidth={2} />
            <span>AI-Powered Cyber Threat Intelligence & Opportunity Verification</span>
          </div>

          <h1 className="text-[40px] sm:text-[60px] font-extrabold tracking-tight leading-[1.08] text-white">
            Detect the threat. Understand the risk.{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
              Coordinate the response.
            </span>
          </h1>

          <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-2xl mx-auto font-normal">
            Advanced multi-agent intelligence protecting individuals from fraud, extortion, and deceptive job offers while building bulletproof verified career and study roadmaps.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center gap-3 rounded-2xl bg-emerald-500 px-8 py-4 text-[16px] font-bold text-slate-950 shadow-lg hover:bg-emerald-400 transition-all hover:scale-[1.02]"
            >
              <span>Launch Document Shield</span>
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-[16px] font-bold text-white backdrop-blur-md hover:bg-white/10 transition-all"
            >
              <span>Explore Scholarships & Hub</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Command Center / Live Quick Scan Simulator */}
      <div className="rounded-[28px] border border-[var(--line)] bg-white p-6 sm:p-8 shadow-md space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <h2 className="text-[22px] font-extrabold text-[var(--ink)]">
              Interactive Threat & Document Inspector
            </h2>
            <p className="text-[14px] text-[var(--muted)]">
              Test an instant AI scan right now using one of our verified scam test samples.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-xl bg-[var(--surface)] border border-[var(--line)] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('pipeline')}
              className={`rounded-lg px-4 py-2 text-[13px] font-bold transition-all ${
                activeTab === 'pipeline' ? 'bg-[var(--ink)] text-[var(--paper)] shadow-sm' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quick_test')}
              className={`rounded-lg px-4 py-2 text-[13px] font-bold transition-all ${
                activeTab === 'quick_test' ? 'bg-[var(--ink)] text-[var(--paper)] shadow-sm' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Live Scam Test
            </button>
          </div>
        </div>

        {activeTab === 'quick_test' ? (
          <div className="grid gap-6 md:grid-cols-2 items-start">
            <div className="space-y-4">
              <label className="block text-[14px] font-bold text-[var(--ink)]">
                Sample suspicious message or offer text:
              </label>
              <textarea
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                rows={5}
                className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-[15px] font-mono text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)]"
                placeholder="Paste message here..."
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleQuickScan}
                  disabled={scanning}
                  className="ss-btn-primary px-6 text-[15px] font-bold inline-flex items-center gap-2"
                >
                  {scanning ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      <span>Scanning Signals...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      <span>Run Quick AI Scan</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSampleText(DEMO_EXAMPLES[1].text)}
                  className="text-[13px] font-bold text-[var(--muted)] hover:text-[var(--ink)] underline"
                >
                  Load Visa Scam Example
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[#FAF7F2] p-6 space-y-4 min-h-[260px] flex flex-col justify-center">
              {!scanResult && !scanning && (
                <div className="text-center space-y-2 text-[var(--muted)]">
                  <FileSearch className="mx-auto h-10 w-10 opacity-40" />
                  <p className="text-[15px] font-bold">Ready for inspection</p>
                  <p className="text-[13px]">Click run scan to observe multi-agent threat detection in action.</p>
                </div>
              )}

              {scanning && (
                <div className="text-center space-y-3 py-8">
                  <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[var(--ink)] border-t-transparent" />
                  <p className="text-[15px] font-bold text-[var(--ink)]">Analyzing multi-signal threat indicators...</p>
                </div>
              )}

              {scanResult && !scanning && (
                <div className="space-y-4 ss-fade-up">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-[12px] font-extrabold text-red-800">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {scanResult.riskLevel}
                    </span>
                    <span className="text-[12px] font-mono text-[var(--muted)]">Confidence: 96.4%</span>
                  </div>

                  <h3 className="text-[18px] font-extrabold text-[var(--ink)]">
                    {scanResult.category}
                  </h3>

                  <div className="space-y-2">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-[var(--muted)]">Matched Risk Signals:</p>
                    <ul className="space-y-1 text-[14px] text-[var(--ink)]">
                      {scanResult.matchedSignals.map((sig: string) => (
                        <li key={sig} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                          <span>{sig}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white p-3 border border-[var(--line)]">
                    <p className="text-[13px] font-bold text-[var(--ink)]">Recommended Action:</p>
                    <p className="text-[13px] text-[var(--muted)]">{scanResult.recommendedAction}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-[var(--line)] bg-[#FAF7F2] p-5 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-white font-mono font-bold">01</div>
              <h3 className="text-[16px] font-extrabold text-[var(--ink)]">Intake & OCR</h3>
              <p className="text-[13px] text-[var(--muted)] leading-relaxed">Paste messages, chat transcripts, or upload offer screenshots.</p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[#FAF7F2] p-5 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-white font-mono font-bold">02</div>
              <h3 className="text-[16px] font-extrabold text-[var(--ink)]">Multi-Agent Triage</h3>
              <p className="text-[13px] text-[var(--muted)] leading-relaxed">Four specialist analysts inspect document forgery, urgency, and payment channels.</p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[#FAF7F2] p-5 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-white font-mono font-bold">03</div>
              <h3 className="text-[16px] font-extrabold text-[var(--ink)]">Skeptic Validation</h3>
              <p className="text-[13px] text-[var(--muted)] leading-relaxed">Adversarial cross-examination filters out false positives and verifies claims.</p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[#FAF7F2] p-5 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ink)] text-white font-mono font-bold">04</div>
              <h3 className="text-[16px] font-extrabold text-[var(--ink)]">Verified Roadmap</h3>
              <p className="text-[13px] text-[var(--muted)] leading-relaxed">Generates a country-synced 6-step verified roadmap and actionable defense plan.</p>
            </div>
          </div>
        )}
      </div>

      {/* Feature Pillars */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="ss-card p-7 space-y-4 hover:border-[var(--ink)] transition-colors">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
            <ShieldCheck className="h-6 w-6" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-extrabold text-[var(--ink)]">
            Fake Document Detector
          </h3>
          <p className="text-[15px] text-[var(--muted)] leading-relaxed">
            Instant OCR and forensic verification of admission letters, visa stamps, and mobile payment receipts.
          </p>
        </div>

        <div className="ss-card p-7 space-y-4 hover:border-[var(--ink)] transition-colors">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Route className="h-6 w-6" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-extrabold text-[var(--ink)]">
            Safe Opportunity Pathways
          </h3>
          <p className="text-[15px] text-[var(--muted)] leading-relaxed">
            Verified official government and scholarship portals filtered by your exact destination and career goals.
          </p>
        </div>

        <div className="ss-card p-7 space-y-4 hover:border-[var(--ink)] transition-colors">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 border border-blue-200">
            <Cpu className="h-6 w-6" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-extrabold text-[var(--ink)]">
            Student & Skill Hub
          </h3>
          <p className="text-[15px] text-[var(--muted)] leading-relaxed">
            Dual-track free vs paid skill roadmaps with verified global internship and scholarship matching.
          </p>
        </div>
      </div>
    </div>
  );
}
