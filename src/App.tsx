import { useState, useMemo, useCallback } from 'react';
import type { Year, ActiveLayer, AreaScale, Occupation, TooltipData } from './types';
import { INDIA_OCCUPATIONS } from './data/indiaOccupations';
import { getTotalWorkforce } from './utils/metrics';
import { formatWorkforce, formatPay, formatPercent, getMetricValue } from './lib/format';
import { getVerdictColor, verdictLabels, verdictLegendItems, formalityLegendItems } from './lib/colors';
import { exportPromptMd } from './lib/exportMd';
import CanvasTreemap from './components/CanvasTreemap';

// ── Constants ────────────────────────────────────────────────

const METRICS: { id: ActiveLayer; label: string }[] = [
  { id: 'exposure', label: 'AI Exposure' },
  { id: 'verdict', label: 'Improved vs. Disrupted' },
  { id: 'outlook', label: 'Hiring Outlook' },
  { id: 'pay', label: 'Median Pay ₹' },
  { id: 'education', label: 'Education' },
];

const TIERS = [
  { id: 'declining', label: 'Declining', min: -100, max: 0, color: '#DC2626' },
  { id: 'flat', label: 'Flat', min: 0, max: 5, color: '#475569' },
  { id: 'growing', label: 'Growing', min: 5, max: 15, color: '#15803D' },
  { id: 'booming', label: 'Booming', min: 15, max: 100, color: '#14532D' },
];

const DARK = {
  bg: '#121316', border: '#26282E', text: '#E5E7EB',
  muted: '#9CA3AF', faint: '#6B7280', inputBg: '#1A1C20', hover: '#1E2024',
};
const LIGHT = {
  bg: '#F8F9FA', border: '#E5E7EB', text: '#1F2937',
  muted: '#6B7280', faint: '#9CA3AF', inputBg: '#FFFFFF', hover: '#F0F1F3',
};

const ABOUT_BLOCKS = [
  { title: 'About This Research Tool', body: "This is an interactive research visualizer mapping 160+ Indian occupations structured on NCO-2015 codes and calibrated to India's 147.7 Crore population / 64.33 Crore workforce (MoSPI PLFS 2025–Oct 2026, QBUSE Nov 2026, NITI Aayog, and the Dec 2026 Parliamentary AI Report). Each rectangle's area is proportional to employment. Color toggles between AI Exposure, AI Verdict (Improved vs. Disrupted), Hiring Outlook, Median Pay (₹ LPA), and Education/Formality. Click any tile to inspect why AI improves or disrupts it. This is not an official government forecast — it is an open exploratory tool." },
  { title: 'LLM-Powered Scoring & Re-Coloring', body: "Inspired by github.com/karpathy/jobs, occupations are scored with transparent rubrics (and exportable via prompt.md) so you can re-score the same Indian workforce by any lens — digital AI exposure, humanoid robotics ROI, global offshoring risk, vernacular voice-AI upside, or climate resilience." },
  { title: 'Caveat on Digital AI Exposure Scores', body: "Scores are rough analytical estimates, not guarantees. A high score does NOT mean a job disappears. Senior software architects score ~9/10 because AI transforms their daily workflow — yet higher productivity can expand demand. Scores cannot fully predict demand elasticity, India's wage-vs-robotics economics, regulatory mandates, or preference for human trust. Many high-exposure roles will be reshaped, not replaced." },
];

// ── Helpers ──────────────────────────────────────────────────

function getWeightedAvg(occupations: Occupation[], layer: ActiveLayer, year: Year): string {
  const total = occupations.reduce((s, o) => s + o.workforceCrore, 0);
  if (total === 0 || occupations.length === 0) return '—';
  switch (layer) {
    case 'exposure': {
      const avg = occupations.reduce((s, o) => s + (year === 2027 ? o.aiExposure2027 : o.aiExposure2028) * o.workforceCrore, 0) / total;
      return `${avg.toFixed(1)}/10`;
    }
    case 'outlook': {
      const avg = occupations.reduce((s, o) => s + (year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028) * o.workforceCrore, 0) / total;
      return `${avg >= 0 ? '+' : ''}${avg.toFixed(1)}%`;
    }
    case 'pay': {
      const avg = occupations.reduce((s, o) => s + o.medianPayLpa * o.workforceCrore, 0) / total;
      return `₹${avg.toFixed(1)}L`;
    }
    case 'verdict': {
      const improved = occupations.filter(o => {
        const v = year === 2027 ? o.verdict2027 : o.verdict2028;
        return v === 'Improved' || v === 'Emerging';
      });
      return `${Math.round(improved.length / occupations.length * 100)}% improved`;
    }
    case 'education': {
      const formal = occupations.filter(o => o.formality === 'Regular Salaried' || o.formality === 'Formal White-Collar');
      return `${Math.round(formal.length / occupations.length * 100)}% formal`;
    }
  }
}

function getBarTiers(layer: ActiveLayer): { label: string; min: number; max: number; color: string }[] {
  switch (layer) {
    case 'exposure': return [
      { label: '0–2', min: 0, max: 2, color: '#14532D' },
      { label: '2–4', min: 2, max: 4, color: '#15803D' },
      { label: '4–6', min: 4, max: 6, color: '#A16207' },
      { label: '6–8', min: 6, max: 8, color: '#C2410C' },
      { label: '8–10', min: 8, max: 11, color: '#DC2626' },
    ];
    case 'outlook': return [
      { label: 'Decline', min: -100, max: 0, color: '#DC2626' },
      { label: 'Flat', min: 0, max: 5, color: '#475569' },
      { label: 'Growing', min: 5, max: 15, color: '#15803D' },
      { label: 'Booming', min: 15, max: 100, color: '#14532D' },
    ];
    case 'pay': return [
      { label: '<₹3L', min: 0, max: 3, color: '#1E293B' },
      { label: '₹3–6L', min: 3, max: 6, color: '#475569' },
      { label: '₹6–12L', min: 6, max: 12, color: '#7C6F3F' },
      { label: '₹12–25L', min: 12, max: 25, color: '#CA8A04' },
      { label: '>₹25L', min: 25, max: 100, color: '#F59E0B' },
    ];
    default: return getBarTiers('exposure');
  }
}

// ── Color Legend ─────────────────────────────────────────────

function ColorLegend({ layer, theme }: { layer: ActiveLayer; theme: typeof DARK }) {
  if (layer === 'exposure') return (
    <div>
      <div className="h-1.5 rounded-sm" style={{ background: 'linear-gradient(to right, #14532D, #15803D, #0F766E, #4D7C0F, #A16207, #CA8A04, #C2410C, #EA580C, #B91C1C, #DC2626)' }} />
      <div className="flex justify-between text-[9px] mt-0.5" style={{ color: theme.faint }}><span>0</span><span>5</span><span>10</span></div>
    </div>
  );
  if (layer === 'verdict') return (
    <div className="space-y-0.5">
      {verdictLegendItems.map(v => (
        <div key={v.label} className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm" style={{ background: v.color }} />
          <span className="text-[10px]" style={{ color: theme.muted }}>{v.label}</span>
        </div>
      ))}
    </div>
  );
  if (layer === 'outlook') return (
    <div>
      <div className="h-1.5 rounded-sm" style={{ background: 'linear-gradient(to right, #DC2626, #B91C1C, #9F1239, #475569, #0F766E, #15803D, #166534, #14532D)' }} />
      <div className="flex justify-between text-[9px] mt-0.5" style={{ color: theme.faint }}><span>-15%</span><span>0%</span><span>+45%</span></div>
    </div>
  );
  if (layer === 'pay') return (
    <div>
      <div className="h-1.5 rounded-sm" style={{ background: 'linear-gradient(to right, #1E293B, #334155, #475569, #64748B, #7C6F3F, #A16207, #CA8A04, #D97706, #EA580C, #F59E0B)' }} />
      <div className="flex justify-between text-[9px] mt-0.5" style={{ color: theme.faint }}><span>₹1.5L</span><span>₹15L</span><span>₹38L</span></div>
    </div>
  );
  return (
    <div className="space-y-0.5">
      {formalityLegendItems.map(f => (
        <div key={f.label} className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm" style={{ background: f.color }} />
          <span className="text-[10px]" style={{ color: theme.muted }}>{f.label}</span>
        </div>
      ))}
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────

export default function App() {
  const [year, setYear] = useState<Year>(2027);
  const [activeLayer, setActiveLayer] = useState<ActiveLayer>('exposure');
  const [areaScale, setAreaScale] = useState<AreaScale>('total');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [dark, setDark] = useState(true);
  const [sidebarView, setSidebarView] = useState<'summary' | 'about'>('summary');
  const [tierFilter, setTierFilter] = useState<string | null>(null);

  const theme = dark ? DARK : LIGHT;

  const filteredOccupations = useMemo(() => {
    let result = INDIA_OCCUPATIONS;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(o => o.title.toLowerCase().includes(q) || o.ncoCode.includes(q));
    }
    if (tierFilter) {
      const tier = TIERS.find(t => t.id === tierFilter);
      if (tier) {
        result = result.filter(o => {
          const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
          return outlook >= tier.min && outlook < tier.max;
        });
      }
    }
    return result;
  }, [searchQuery, tierFilter, year]);

  const selectedOccupation = useMemo(
    () => INDIA_OCCUPATIONS.find(o => o.id === selectedId) ?? null,
    [selectedId],
  );

  const totalWorkforce = useMemo(() => getTotalWorkforce(INDIA_OCCUPATIONS), []);
  const weightedAvg = useMemo(() => getWeightedAvg(filteredOccupations, activeLayer, year), [filteredOccupations, activeLayer, year]);

  const barTiers = getBarTiers(activeLayer === 'verdict' || activeLayer === 'education' ? 'exposure' : activeLayer);
  const barLabel = activeLayer === 'outlook' ? 'Outlook' : activeLayer === 'pay' ? 'Pay' : 'Exposure';

  const barData = useMemo(() => {
    const counts = barTiers.map(t => {
      const count = filteredOccupations.filter(o => {
        if (activeLayer === 'exposure') {
          const exp = year === 2027 ? o.aiExposure2027 : o.aiExposure2028;
          return exp >= t.min && exp < t.max;
        }
        if (activeLayer === 'outlook') {
          const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
          return outlook >= t.min && outlook < t.max;
        }
        if (activeLayer === 'pay') return o.medianPayLpa >= t.min && o.medianPayLpa < t.max;
        return false;
      }).length;
      return { ...t, count };
    });
    const max = Math.max(...counts.map(c => c.count), 1);
    return { counts, max };
  }, [filteredOccupations, activeLayer, year, barTiers]);

  const tierCounts = useMemo(() => TIERS.map(tier => ({
    ...tier,
    count: INDIA_OCCUPATIONS.filter(o => {
      const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
      return outlook >= tier.min && outlook < tier.max;
    }).length,
  })), [year]);

  const handleHover = useCallback((occ: Occupation | null, e: React.MouseEvent | null) => {
    if (occ && e) setTooltip({ occupation: occ, x: e.clientX, y: e.clientY });
    else setTooltip(null);
  }, []);

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    setSidebarView('summary');
  }, []);

  const handleBack = useCallback(() => {
    setSelectedId(null);
    setSidebarView('summary');
  }, []);

  // ── Render ─────────────────────────────────────────────────

  const showRoleDetail = !!selectedOccupation;
  const showAbout = !showRoleDetail && sidebarView === 'about';

  return (
    <div className="h-screen min-h-[680px] flex overflow-hidden" style={{ background: theme.bg, color: theme.text, fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }}>
      {/* ── Left Sidebar (270px) ── */}
      <aside className="w-[270px] shrink-0 flex flex-col overflow-y-auto border-r" style={{ borderColor: theme.border }}>
        {showRoleDetail && selectedOccupation ? (
          /* ── Role Detail View ── */
          <div className="p-4 space-y-3">
            <button onClick={handleBack} className="text-[12px] hover:opacity-80 transition-opacity" style={{ color: theme.muted }}>← Back to summary</button>
            <div>
              <h2 className="text-[15px] font-semibold leading-tight" style={{ color: theme.text }}>{selectedOccupation.title}</h2>
              <p className="text-[10px] mt-0.5" style={{ color: theme.faint }}>NCO-{selectedOccupation.ncoCode} · {selectedOccupation.sector}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="text-[9px]" style={{ color: theme.faint }}>Median Pay</div>
                <div className="text-[12px] font-medium" style={{ color: theme.text }}>{formatPay(selectedOccupation.medianPayLpa)}</div>
              </div>
              <div>
                <div className="text-[9px]" style={{ color: theme.faint }}>Workforce</div>
                <div className="text-[12px] font-medium" style={{ color: theme.text }}>{formatWorkforce(selectedOccupation.workforceCrore)}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="text-[9px]" style={{ color: theme.faint }}>Exposure 2027→28</div>
                <div className="text-[12px] font-medium" style={{ color: theme.text }}>{selectedOccupation.aiExposure2027.toFixed(1)} → {selectedOccupation.aiExposure2028.toFixed(1)}</div>
              </div>
              <div>
                <div className="text-[9px]" style={{ color: theme.faint }}>Outlook 2027→28</div>
                <div className="text-[12px] font-medium" style={{ color: selectedOccupation.hiringOutlook2028 >= 0 ? '#15803D' : '#DC2626' }}>
                  {formatPercent(selectedOccupation.hiringOutlook2027)} → {formatPercent(selectedOccupation.hiringOutlook2028)}
                </div>
              </div>
            </div>
            {(() => {
              const verdict = year === 2027 ? selectedOccupation.verdict2027 : selectedOccupation.verdict2028;
              return (
                <div>
                  <div className="text-[9px] mb-0.5" style={{ color: theme.faint }}>Verdict</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ background: getVerdictColor(verdict) }} />
                    <span className="text-[11px]" style={{ color: theme.text }}>{verdictLabels[verdict]}</span>
                  </div>
                </div>
              );
            })()}
            {selectedOccupation.taskSplit && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>Task Split</div>
                <div className="flex h-3 rounded-sm overflow-hidden" style={{ background: theme.border }}>
                  <div style={{ width: `${selectedOccupation.taskSplit.automatedPct}%`, background: '#DC2626' }} />
                  <div style={{ width: `${selectedOccupation.taskSplit.augmentedPct}%`, background: '#0891B2' }} />
                  <div style={{ width: `${selectedOccupation.taskSplit.humanCorePct}%`, background: '#15803D' }} />
                </div>
                <div className="flex justify-between text-[9px] mt-0.5" style={{ color: theme.faint }}>
                  <span>Auto {selectedOccupation.taskSplit.automatedPct}%</span>
                  <span>Aug {selectedOccupation.taskSplit.augmentedPct}%</span>
                  <span>Human {selectedOccupation.taskSplit.humanCorePct}%</span>
                </div>
              </div>
            )}
            <div>
              <div className="text-[9px] mb-1" style={{ color: theme.faint }}>
                {selectedOccupation.isImprovedByAI ? 'Why Improved by AI' : 'Why Not Improved by AI'}
              </div>
              <p className="text-[11px] leading-relaxed" style={{ color: theme.muted }}>{selectedOccupation.tldr}</p>
            </div>
            {selectedOccupation.keyDrivers && selectedOccupation.keyDrivers.length > 0 && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>Key Drivers</div>
                <ul className="space-y-1">
                  {selectedOccupation.keyDrivers.map((d, i) => (
                    <li key={i} className="text-[11px] leading-relaxed flex items-start gap-1.5" style={{ color: theme.muted }}>
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: theme.faint }} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {selectedOccupation.frictionOrBottleneck && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>India-Specific Context</div>
                <p className="text-[11px] leading-relaxed" style={{ color: theme.muted }}>{selectedOccupation.frictionOrBottleneck}</p>
              </div>
            )}
            {selectedOccupation.topIndianHubs && selectedOccupation.topIndianHubs.length > 0 && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>Top Hubs</div>
                <p className="text-[11px]" style={{ color: theme.muted }}>{selectedOccupation.topIndianHubs.join(' · ')}</p>
              </div>
            )}
            {selectedOccupation.pivotSkills2027 && selectedOccupation.pivotSkills2027.length > 0 && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>Pivot Skills 2027</div>
                <p className="text-[11px]" style={{ color: theme.muted }}>{selectedOccupation.pivotSkills2027.join(' · ')}</p>
              </div>
            )}
          </div>
        ) : showAbout ? (
          /* ── About / Research Notes View ── */
          <div className="p-4 space-y-4">
            <button onClick={() => setSidebarView('summary')} className="text-[12px] hover:opacity-80 transition-opacity" style={{ color: theme.muted }}>← Back to summary</button>
            {ABOUT_BLOCKS.map(block => (
              <div key={block.title}>
                <h3 className="text-[12px] font-semibold mb-1" style={{ color: theme.text }}>{block.title}</h3>
                <p className="text-[11px] leading-relaxed" style={{ color: theme.muted }}>{block.body}</p>
              </div>
            ))}
          </div>
        ) : (
          /* ── Summary View ── */
          <div className="p-4 space-y-4">
            {/* Title */}
            <div>
              <h1 className="text-[15px] font-semibold leading-tight" style={{ color: theme.text }}>India Job Market Visualizer</h1>
              <p className="text-[10px] mt-1" style={{ color: theme.faint }}>180+ occupations · 64.3 Cr workforce · 2027–28</p>
            </div>

            {/* Metric selector */}
            <div className="space-y-0.5">
              {METRICS.map(m => (
                <button
                  key={m.id}
                  onClick={() => setActiveLayer(m.id)}
                  className="block w-full text-left text-[12px] py-1 px-2 rounded transition-colors"
                  style={{
                    color: activeLayer === m.id ? theme.text : theme.muted,
                    background: activeLayer === m.id ? theme.hover : 'transparent',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Year toggle */}
            <div className="flex items-center gap-2 text-[11px]">
              <span style={{ color: theme.faint }}>Year:</span>
              <button onClick={() => setYear(2027)} style={{ color: year === 2027 ? theme.text : theme.faint }}>2027</button>
              <span style={{ color: theme.faint }}>|</span>
              <button onClick={() => setYear(2028)} style={{ color: year === 2028 ? theme.text : theme.faint }}>2028</button>
            </div>

            {/* Scale toggle */}
            <div className="flex items-center gap-2 text-[11px]">
              <span style={{ color: theme.faint }}>Size:</span>
              <button onClick={() => setAreaScale('total')} style={{ color: areaScale === 'total' ? theme.text : theme.faint }}>Actual</button>
              <span style={{ color: theme.faint }}>|</span>
              <button onClick={() => setAreaScale('formal')} style={{ color: areaScale === 'formal' ? theme.text : theme.faint }}>Urban Focus</button>
            </div>

            {/* Search */}
            <input
              type="text"
              placeholder="Filter roles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full text-[12px] px-2 py-1.5 outline-none rounded"
              style={{ background: theme.inputBg, color: theme.text, border: `1px solid ${theme.border}` }}
            />

            {/* Inline stats */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span style={{ color: theme.muted }}>Total Jobs</span>
                <span style={{ color: theme.text }}>{totalWorkforce.toFixed(2)} Cr <span style={{ color: theme.faint }}>of 147.7 Cr</span></span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span style={{ color: theme.muted }}>Weighted Avg</span>
                <span style={{ color: theme.text }}>{weightedAvg}</span>
              </div>
            </div>

            {/* Mini bar chart */}
            <div>
              <div className="text-[10px] mb-1" style={{ color: theme.faint }}>Jobs by {barLabel}</div>
              <div className="space-y-0.5">
                {barData.counts.map(t => (
                  <div key={t.label} className="flex items-center gap-1.5">
                    <span className="text-[9px] w-12 shrink-0" style={{ color: theme.faint }}>{t.label}</span>
                    <div className="flex-1 h-2 rounded-sm overflow-hidden" style={{ background: theme.inputBg }}>
                      <div className="h-full rounded-sm" style={{ width: `${(t.count / barData.max) * 100}%`, background: t.color }} />
                    </div>
                    <span className="text-[9px] w-5 text-right shrink-0" style={{ color: theme.faint }}>{t.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tier breakdown */}
            <div>
              <div className="text-[10px] mb-1" style={{ color: theme.faint }}>Breakdown by Tier</div>
              <div className="space-y-0.5">
                {tierCounts.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTierFilter(tierFilter === t.id ? null : t.id)}
                    className="flex items-center justify-between w-full text-[11px] py-0.5 px-1 rounded transition-colors"
                    style={{ background: tierFilter === t.id ? theme.hover : 'transparent' }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-sm" style={{ background: t.color }} />
                      <span style={{ color: tierFilter === t.id ? theme.text : theme.muted }}>{t.label}</span>
                    </div>
                    <span style={{ color: theme.faint }}>{t.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color legend */}
            <div>
              <div className="text-[10px] mb-1" style={{ color: theme.faint }}>Color Legend</div>
              <ColorLegend layer={activeLayer} theme={theme} />
            </div>

            {/* Footer */}
            <div className="pt-2 border-t flex items-center justify-between text-[10px]" style={{ borderColor: theme.border }}>
              <button onClick={() => setSidebarView('about')} className="hover:opacity-80 transition-opacity" style={{ color: theme.faint }}>About</button>
              <button onClick={() => exportPromptMd(INDIA_OCCUPATIONS, year)} className="hover:opacity-80 transition-opacity" style={{ color: theme.faint }}>Export</button>
              <button onClick={() => setDark(!dark)} className="hover:opacity-80 transition-opacity" style={{ color: theme.faint }}>{dark ? 'Light' : 'Dark'}</button>
            </div>
          </div>
        )}
      </aside>

      {/* ── Right Main Area ── */}
      <main className="flex-1 h-full min-h-[640px] relative overflow-hidden">
        <CanvasTreemap
          occupations={filteredOccupations}
          activeLayer={activeLayer}
          year={year}
          areaScale={areaScale}
          selectedId={selectedId}
          onSelect={handleSelect}
          onHover={handleHover}
          bgColor={theme.bg}
        />

        {/* Inline floating tooltip */}
        {tooltip && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: Math.min(tooltip.x + 14, window.innerWidth - 240),
              top: Math.min(tooltip.y + 14, window.innerHeight - 70),
            }}
          >
            <div className="px-2.5 py-1.5" style={{ background: theme.bg, border: `1px solid ${theme.border}` }}>
              <div className="text-[12px] font-medium leading-tight" style={{ color: theme.text }}>
                {tooltip.occupation.title}
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: theme.muted }}>
                {formatWorkforce(tooltip.occupation.workforceCrore)} · {formatPay(tooltip.occupation.medianPayLpa)} · {getMetricValue(tooltip.occupation, activeLayer, year)}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
