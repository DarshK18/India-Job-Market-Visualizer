import { useState, useEffect } from 'react';
import {
  X, Database, SlidersHorizontal, Calendar, Layers, Scale,
  MousePointerClick, BarChart3, ArrowRight, AlertTriangle,
} from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function IntroGuideModal({ open, onClose }: Props) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const handleClose = () => {
    if (dontShowAgain) {
      localStorage.setItem('india-jobs-guide-dismissed', 'true');
    }
    onClose();
  };

  if (!open) return null;

  const controls = [
    { icon: Calendar, title: '2027 / 2028 Toggle', desc: 'Compare year-over-year AI exposure and hiring shifts.' },
    { icon: Layers, title: '5 Color Layers', desc: 'Switch between AI Exposure, AI Verdict (Improved vs. Disrupted), Hiring Outlook, Median Pay (₹ LPA), and Education/Formality.' },
    { icon: Scale, title: 'Linear vs. Balanced Scale', desc: 'Toggle true workforce area (agriculture dominates) vs. balanced view to inspect urban IT/GCC/BFSI roles clearly.' },
    { icon: MousePointerClick, title: 'Click / Shift+Click Tiles', desc: 'Click any tile for the causal "Why Improved vs. Not Improved" breakdown; Shift+Click to pin up to 3 roles into Compare.' },
    { icon: BarChart3, title: 'Analytics / Simulator / Export', desc: 'View scatter charts, stress-test 2027–28 scenarios, or export the full dataset for LLMs.', span: true },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={handleClose}>
      <div
        className="bg-[#111622] border border-[#1E2738] rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E2738] sticky top-0 bg-[#111622] z-10">
          <div className="flex items-center gap-2">
            <Database size={16} className="text-[#94A3B8]" />
            <h2 className="text-sm font-bold text-[#F1F5F9]">Guide · India Jobs Visualizer (2027–2028)</h2>
          </div>
          <button onClick={handleClose} className="text-[#64748B] hover:text-[#F1F5F9] p-1 rounded hover:bg-[#1E2738] transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-4 space-y-5">
          {/* Section A: Karpathy-style Research Note */}
          <section className="space-y-3">
            <div>
              <h3 className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Database size={12} /> About This Research Tool
              </h3>
              <p className="text-[12px] text-[#CBD5E1] leading-relaxed">
                This is an interactive research visualizer mapping 160+ Indian occupations structured on NCO-2015 codes and calibrated to India's 147.7 Crore population / 64.33 Crore workforce (MoSPI PLFS 2025–Oct 2026, QBUSE Nov 2026, NITI Aayog, and the Dec 2026 Parliamentary AI Report). Each rectangle's area is proportional to employment. Color toggles between AI Exposure, AI Verdict (Improved vs. Disrupted), Hiring Outlook, Median Pay (₹ LPA), and Education/Formality. Click any tile to inspect why AI improves or disrupts it. This is not an official government forecast — it is an open exploratory tool.
              </p>
            </div>
            <div>
              <h3 className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <SlidersHorizontal size={12} /> LLM-Powered Scoring & Re-Coloring
              </h3>
              <p className="text-[12px] text-[#CBD5E1] leading-relaxed">
                Inspired by github.com/karpathy/jobs, occupations are scored with transparent rubrics (and exportable via prompt.md) so you can re-score the same Indian workforce by any lens — digital AI exposure, humanoid robotics ROI, global offshoring risk, vernacular voice-AI upside, or climate resilience.
              </p>
            </div>
            <div>
              <h3 className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <AlertTriangle size={12} /> Caveat on Digital AI Exposure Scores
              </h3>
              <p className="text-[12px] text-[#CBD5E1] leading-relaxed">
                Scores are rough analytical estimates, not guarantees. A high score does NOT mean a job disappears. Senior software architects score ~9/10 because AI transforms their daily workflow — yet higher productivity can expand demand. Scores cannot fully predict demand elasticity, India's wage-vs-robotics economics, regulatory mandates, or preference for human trust. Many high-exposure roles will be reshaped, not replaced.
              </p>
            </div>
          </section>

          {/* Section B: Controls Guide */}
          <section>
            <h3 className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <SlidersHorizontal size={12} /> How to Use — Controls & Buttons
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {controls.map((ctrl, i) => {
                const Icon = ctrl.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-2 p-2.5 rounded-lg border border-[#1E2738] bg-[#0F1520] ${
                      ctrl.span ? 'col-span-2' : ''
                    }`}
                  >
                    <Icon size={14} className="mt-0.5 shrink-0 text-[#94A3B8]" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#F1F5F9]">{ctrl.title}</div>
                      <div className="text-[10px] text-[#64748B] mt-0.5 leading-relaxed">{ctrl.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>



          {/* Don't show again */}
          <label className="flex items-center gap-2 text-[11px] text-[#64748B] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={e => setDontShowAgain(e.target.checked)}
              className="accent-[#0891B2] w-3.5 h-3.5"
            />
            Don't show this guide again
          </label>

          {/* CTA */}
          <button
            onClick={handleClose}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E2738] hover:bg-[#2A3548] text-[#F1F5F9] text-[12px] font-semibold transition-colors border border-[#334155]"
          >
            Start Exploring Map <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
