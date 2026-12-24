import { useEffect, useState } from 'react';
import { X, ShieldAlert } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  initialTab?: 'disclaimer' | 'privacy';
}

export default function DisclaimerModal({ open, onClose, initialTab = 'disclaimer' }: Props) {
  const [tab, setTab] = useState<'disclaimer' | 'privacy'>(initialTab);

  useEffect(() => {
    // Reset the active tab when the modal opens.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const sections = [
    {
      num: 1,
      title: 'Independent Research Model (Not Official Forecasts)',
      body:
        'The 2027–2028 AI exposure scores, hiring outlook percentages, and verdict classifications presented in this visualizer are independent analytical estimates synthesized from publicly available 2015–2026 sources. They are not official Government of India projections, MoSPI forecasts, NITI Aayog mandates, or guarantees of future labor market outcomes. The methodology combines NCO-2015 occupation codes with PLFS workforce baselines and applies a proprietary scoring framework. NCO-2015 is only India\u2019s active job-code taxonomy; all population, employment, and AI estimates use 2025\u2013Dec 2026 data.',
    },
    {
      num: 2,
      title: 'Not a Sole Decision Basis',
      body:
        'This tool is designed for research, analysis, and exploration. Users are explicitly advised not to rely solely on these projections for career decisions, hiring strategies, educational choices, or financial investments. Real-world outcomes depend on government policy shifts, enterprise AI adoption velocity, macroeconomic conditions, regional factors, and individual upskilling efforts. Always consult multiple sources and professional advisors before making decisions.',
    },
    {
      num: 3,
      title: 'AI Exposure Definition',
      body:
        'The "AI Exposure Score" (0–10) measures the degree to which AI technologies transform the tasks within an occupation—not automatic job disappearance. A high exposure score means AI significantly changes how the work is done (through automation, augmentation, or restructuring), not that the job will vanish. Many high-exposure roles are "Improved / Augmented" by AI, leading to higher productivity and potentially higher wages. Conversely, low-exposure "Physically Insulated" roles are not necessarily safe from economic disruption.',
    },
    {
      num: 4,
      title: 'Privacy Notice (100% Client-Side)',
      body:
        'This application operates entirely in your browser. There is zero server-side tracking, no personal data collection, no cookies beyond a single localStorage preference (to remember if you dismissed the welcome guide), and no third-party analytics. No information about your usage, selections, or interactions is transmitted to any server. The application can be used offline once loaded.',
    },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-[#111622] border border-[#1E2738] rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E2738] sticky top-0 bg-[#111622] z-10">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-[#94A3B8]" />
            <h2 className="text-sm font-bold text-[#F1F5F9]">Disclaimer & Scope</h2>
          </div>
          <button onClick={onClose} className="text-[#64748B] hover:text-[#F1F5F9] p-1 rounded hover:bg-[#1E2738] transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-5 pt-3">
          <button
            onClick={() => setTab('disclaimer')}
            className={`px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
              tab === 'disclaimer' ? 'bg-[#1E2738] text-[#F1F5F9]' : 'text-[#64748B] hover:text-[#94A3B8]'
            }`}
          >
            Disclaimer & Scope
          </button>
          <button
            onClick={() => setTab('privacy')}
            className={`px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
              tab === 'privacy' ? 'bg-[#1E2738] text-[#F1F5F9]' : 'text-[#64748B] hover:text-[#94A3B8]'
            }`}
          >
            Privacy Policy
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-4 space-y-4">
          {(tab === 'disclaimer' ? sections.slice(0, 3) : [sections[3]]).map(s => (
            <div key={s.num}>
              <div className="flex items-baseline gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-bold text-[#475569]">{s.num}.</span>
                <h3 className="text-[12px] font-semibold text-[#F1F5F9]">{s.title}</h3>
              </div>
              <p className="text-[11px] text-[#94A3B8] leading-relaxed pl-5">{s.body}</p>
            </div>
          ))}

          {tab === 'disclaimer' && (
            <div className="pt-3 border-t border-[#1E2738] space-y-3">
              <h3 className="text-[12px] font-bold text-[#F1F5F9]">Research Methodology & Transparency</h3>
              <div>
                <h4 className="text-[11px] font-semibold text-[#94A3B8] mb-1">About This Research Tool</h4>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                  This is an interactive research visualizer mapping 160+ Indian occupations structured on NCO-2015 codes and calibrated to India's 147.7 Crore population / 64.33 Crore workforce (MoSPI PLFS 2025–Oct 2026, QBUSE Nov 2026, NITI Aayog, and the Dec 2026 Parliamentary AI Report). Each rectangle's area is proportional to employment. Color toggles between AI Exposure, AI Verdict (Improved vs. Disrupted), Hiring Outlook, Median Pay (₹ LPA), and Education/Formality. Click any tile to inspect why AI improves or disrupts it. This is not an official government forecast — it is an open exploratory tool.
                </p>
              </div>
              <div>
                <h4 className="text-[11px] font-semibold text-[#94A3B8] mb-1">LLM-Powered Scoring & Re-Coloring</h4>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                  Inspired by github.com/karpathy/jobs, occupations are scored with transparent rubrics (and exportable via prompt.md) so you can re-score the same Indian workforce by any lens — digital AI exposure, humanoid robotics ROI, global offshoring risk, vernacular voice-AI upside, or climate resilience.
                </p>
              </div>
              <div>
                <h4 className="text-[11px] font-semibold text-[#94A3B8] mb-1">Caveat on Digital AI Exposure Scores</h4>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                  Scores are rough analytical estimates, not guarantees. A high score does NOT mean a job disappears. Senior software architects score ~9/10 because AI transforms their daily workflow — yet higher productivity can expand demand. Scores cannot fully predict demand elasticity, India's wage-vs-robotics economics, regulatory mandates, or preference for human trust. Many high-exposure roles will be reshaped, not replaced.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
