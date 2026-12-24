import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useToastStack } from './components/useToastStack';
import { Moon, Sun, Layers3, Compass, GitCompareArrows, Plus, Check } from 'lucide-react';
import { InsightCarousel, Odometer, TextDecoder } from './components/VisualEffects';
import type { Year, ActiveLayer, AreaScale, Occupation, TooltipData } from './types';
import { INDIA_OCCUPATIONS, ncoDivisions } from './data/indiaOccupations';
import { getTotalWorkforce } from './utils/metrics';
import { formatWorkforce, formatPay, formatPercent, getMetricValue } from './lib/format';
import { getVerdictColor, getExposureColor, getPayColor, verdictLabels, verdictLegendItems, formalityLegendItems, exposureStopsExport, payStopsExport } from './lib/colors';
import { exportPromptMd } from './lib/exportMd';
import CanvasTreemap from './components/CanvasTreemap';
import EditorialAboutSection from './components/EditorialAboutSection';
import JobVisualizerChatbot from './components/JobVisualizerChatbot';
import IntroGuideModal from './components/IntroGuideModal';
import CompareView from './components/CompareView';
import AgricultureExplorer, { CropDetailContent } from './components/AgricultureExplorer';
import SectorBrowser from './components/SectorBrowser';
import { findCropProfiles, getAgricultureGroup } from './data/agricultureProfiles';
import { getAgricultureOverview, getAgricultureWorkProfile } from './data/agricultureRoles';
import { AGENT_SOURCES, getAgentImpact } from './data/agentImpact';
import AgentImpactBrief from './components/AgentImpactBrief';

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
  bg: '#0C1523', border: '#29374B', text: '#EAF2FF',
  muted: '#A4B4CA', faint: '#8495AC', inputBg: '#142033', hover: '#20324B',
};
const LIGHT = {
  bg: '#F8F9FA', border: '#E5E7EB', text: '#1F2937',
  muted: '#6B7280', faint: '#9CA3AF', inputBg: '#FFFFFF', hover: '#F0F1F3',
};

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
      { label: '0–2', min: 0, max: 2, color: getExposureColor(1) },
      { label: '2–4', min: 2, max: 4, color: getExposureColor(3) },
      { label: '4–6', min: 4, max: 6, color: getExposureColor(5) },
      { label: '6–8', min: 6, max: 8, color: getExposureColor(7) },
      { label: '8–10', min: 8, max: 11, color: getExposureColor(9) },
    ];
    case 'outlook': return [
      { label: 'Decline', min: -100, max: 0, color: '#DC2626' },
      { label: 'Flat', min: 0, max: 5, color: '#475569' },
      { label: 'Growing', min: 5, max: 15, color: '#15803D' },
      { label: 'Booming', min: 15, max: 100, color: '#14532D' },
    ];
    case 'pay': return [
      { label: '<₹3L', min: 0, max: 3, color: getPayColor(2) },
      { label: '₹3–6L', min: 3, max: 6, color: getPayColor(4) },
      { label: '₹6–12L', min: 6, max: 12, color: getPayColor(9) },
      { label: '₹12–25L', min: 12, max: 25, color: getPayColor(18) },
      { label: '>₹25L', min: 25, max: 100, color: getPayColor(30) },
    ];
    default: return getBarTiers('exposure');
  }
}

// ── Color Legend ─────────────────────────────────────────────

function ColorLegend({ layer, theme }: { layer: ActiveLayer; theme: typeof DARK }) {
  if (layer === 'exposure') return (
    <div>
      <div className="h-1.5 rounded-sm" style={{ background: `linear-gradient(to right, ${exposureStopsExport.map(s => `${s.color} ${s.stop * 10}%`).join(', ')})` }} />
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
      <div className="h-1.5 rounded-sm" style={{ background: `linear-gradient(to right, ${payStopsExport.map(s => `${s.color} ${(s.stop - 1.5) / 36.5 * 100}%`).join(', ')})` }} />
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
  const [guideOpen, setGuideOpen] = useState(() => {
    try { return localStorage.getItem('india-jobs-guide-seen-v2') !== 'true'; } catch { return true; }
  });
  const [compareList, setCompareList] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState<Year>(2027);
  const [activeLayer, setActiveLayer] = useState<ActiveLayer>('exposure');
  const [areaScale, setAreaScale] = useState<AreaScale>('total');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [selectedDivision, setSelectedDivision] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('market-theme') !== 'light'; } catch { return true; }
  });
  const [wipe, setWipe] = useState(false);
  const { notify, stack } = useToastStack();
  useEffect(() => {
    try { localStorage.setItem('market-theme', dark ? 'dark' : 'light'); } catch { /* storage unavailable */ }
  }, [dark]);
  useEffect(() => {
    if (!wipe) return;
    const timer = window.setTimeout(() => setWipe(false), 650);
    return () => window.clearTimeout(timer);
  }, [wipe]);
  const toggleTheme = () => {
    setDark(value => !value);
    setWipe(true);
    notify(dark ? 'Light theme enabled' : 'Dark theme enabled');
  };
  const [tierFilter, setTierFilter] = useState<string | null>(null);

  useEffect(() => {
    if (selectedId && sidebarRef.current) sidebarRef.current.scrollTop = 0;
  }, [selectedId]);
  useEffect(() => {
    if (selectedDivision !== null || (selectedId && getAgricultureOverview(selectedId))) {
      document.getElementById('exploration-panel')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }, [selectedDivision, selectedId]);
  useEffect(() => {
    if (compareOpen && mainRef.current) mainRef.current.scrollTop = 0;
  }, [compareOpen]);

  const theme = dark ? DARK : LIGHT;
  const cropMatches = useMemo(() => findCropProfiles(searchQuery), [searchQuery]);

  const filteredOccupations = useMemo(() => {
    let result = INDIA_OCCUPATIONS;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(o => o.title.toLowerCase().includes(q) || o.ncoCode.includes(q) ||
        cropMatches.some(match => match.parentId === o.id));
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
  }, [searchQuery, tierFilter, year, cropMatches]);

  const selectedOccupation = useMemo(
    () => INDIA_OCCUPATIONS.find(o => o.id === selectedId) ?? null,
    [selectedId],
  );
  const roleDrivers = selectedOccupation?.keyDrivers?.filter(driver =>
    driver !== selectedOccupation.tldr && driver !== selectedOccupation.frictionOrBottleneck) ?? [];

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

  const handleSelect = useCallback((id: string, cropId?: string) => {
    setSelectedId(id);
    setSelectedCrop(cropId ?? null);
    setSelectedDivision(null);
    setCompareOpen(false);
  }, []);

  const selectCrop = (parentId: string, cropId: string) => {
    setSelectedId(parentId);
    setSelectedCrop(cropId);
    setSelectedDivision(null);
    setCompareOpen(false);
  };

  const selectDivision = (id: number) => {
    setSelectedDivision(id);
    setSelectedId(null);
    setSelectedCrop(null);
    setCompareOpen(false);
  };

  const handleBack = useCallback(() => {
    setSelectedId(null);
    setSelectedCrop(null);
  }, []);

  const scrollToAbout = useCallback(() => {
    setCompareOpen(false);
    window.setTimeout(() => {
    document.getElementById('about-and-data')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  }, []);

  const closeGuide = useCallback(() => {
    setGuideOpen(false);
    try { localStorage.setItem('india-jobs-guide-seen-v2', 'true'); } catch { /* storage unavailable */ }
  }, []);

  const openGuide = () => {
    setCompareOpen(false);
    setSelectedId(null);
    setGuideOpen(true);
  };

  const prepareGuideStep = useCallback((target?: string) => {
    if (target !== 'compare') setCompareOpen(false);
    if (target === 'metrics' || target === 'year-scale' || target === 'search') setSelectedId(null);
  }, []);

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(list => list.filter(item => item !== id));
      notify('Role removed from comparison');
    } else if (compareList.length < 3) {
      setCompareList(list => [...list, id]);
      notify('Role added to comparison');
    } else {
      notify('Compare up to three roles at a time');
    }
  };

  // ── Render ─────────────────────────────────────────────────

  const showRoleDetail = !!selectedOccupation;

  return (
    <div className={`market-app ${dark ? 'theme-dark' : 'theme-light'} h-screen flex overflow-hidden`} style={{ background: theme.bg, color: theme.text }}>
      {/* ── Left Sidebar (270px) ── */}
      <aside ref={sidebarRef} className="w-[270px] shrink-0 flex flex-col overflow-y-auto border-r" style={{ borderColor: theme.border }}>
        <div className="guide-toolbar">
          <button onClick={openGuide}><Compass size={15} /> Guide</button>
          <button data-guide="compare" onClick={() => setCompareOpen(value => !value)}>
            <GitCompareArrows size={15} /> {compareOpen ? 'Map' : `Compare (${compareList.length})`}
          </button>
        </div>
        {showRoleDetail && selectedOccupation ? (
          /* ── Role Detail View ── */
          <div className="p-4 space-y-3">
            <button onClick={handleBack} className="text-[12px] hover:opacity-80 transition-opacity" style={{ color: theme.muted }}>← Back to summary</button>
            <div>
              <h2 className="text-[15px] font-semibold leading-tight" style={{ color: theme.text }}>{selectedOccupation.title}</h2>
              <p className="text-[10px] mt-0.5" style={{ color: theme.faint }}>NCO-{selectedOccupation.ncoCode} · {selectedOccupation.sector}</p>
            </div>
            <button className="compare-add" onClick={() => toggleCompare(selectedOccupation.id)}>
              {compareList.includes(selectedOccupation.id) ? <Check size={14} /> : <Plus size={14} />}
              {compareList.includes(selectedOccupation.id) ? 'Remove from Compare' : 'Add to Compare'}
            </button>
            {getAgricultureOverview(selectedOccupation.id) && <p className="crop-note">Figures below describe the tracked occupation.</p>}
            <details className="sidebar-section">
              <summary>AI agents &amp; skills impact</summary>
              <div className="sidebar-section-body space-y-2 text-[11px] leading-relaxed" style={{ color: theme.muted }}>
                <p><strong>Workflow</strong> · {getAgentImpact(selectedOccupation).workflow}</p>
                <p><strong>Job impact</strong> · {getAgentImpact(selectedOccupation).effect}</p>
                <p>{getAgentImpact(selectedOccupation).check}</p>
                <p>Qualitative scenario for {year}. Existing scores remain project estimates.</p>
                {AGENT_SOURCES.map(source => <a key={source.url} className="block underline" href={source.url} target="_blank" rel="noreferrer">{source.title}</a>)}
              </div>
            </details>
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
                {getAgricultureOverview(selectedOccupation.id) ? 'Occupation overview' : selectedOccupation.isImprovedByAI ? 'Why Improved by AI' : 'Why Not Improved by AI'}
              </div>
              <p className="text-[11px] leading-relaxed" style={{ color: theme.muted }}>{getAgricultureOverview(selectedOccupation.id) ?? selectedOccupation.tldr}</p>
            </div>
            {!getAgricultureOverview(selectedOccupation.id) && roleDrivers.length > 0 && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>Key Drivers</div>
                <ul className="space-y-1">
                  {roleDrivers.map((d, i) => (
                    <li key={i} className="text-[11px] leading-relaxed flex items-start gap-1.5" style={{ color: theme.muted }}>
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: theme.faint }} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {!getAgricultureOverview(selectedOccupation.id) && selectedOccupation.frictionOrBottleneck && (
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
            {!getAgricultureOverview(selectedOccupation.id) && selectedOccupation.pivotSkills2027 && selectedOccupation.pivotSkills2027.length > 0 && (
              <div>
                <div className="text-[9px] mb-1" style={{ color: theme.faint }}>Sector skill pathways</div>
                <p className="text-[11px]" style={{ color: theme.muted }}>{selectedOccupation.pivotSkills2027.join(' · ')}</p>
              </div>
            )}
          </div>
        ) : (
          /* ── Summary View ── */
          <div className="sidebar-content p-4 space-y-4">
            {/* Title */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h1 className="text-[15px] font-semibold leading-tight" style={{ color: theme.text }}>India Job Market Visualizer</h1>
                <button onClick={toggleTheme} className="theme-button shrink-0" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
                <a
                  href="https://github.com/DarshK18/India-Job-Market-Visualizer.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] underline underline-offset-2 shrink-0 hover:opacity-80 transition-opacity"
                  style={{ color: theme.muted }}
                >
                  GitHub
                </a>
              </div>
              <p className="text-[10px] mt-1" style={{ color: theme.faint }}>{INDIA_OCCUPATIONS.length} occupations · {totalWorkforce.toFixed(2)} Cr workforce · 2027–28</p>
            </div>

            {/* Metric selector */}
            <div className="space-y-0.5" data-guide="metrics">
              {METRICS.map(m => (
                <button
                  key={m.id}
                  onClick={() => setActiveLayer(m.id)}
                  className={`metric-option block w-full text-left text-[12px] py-1 px-2 rounded transition-colors ${activeLayer === m.id ? 'metric-active' : ''}`}
                  style={{
                    color: activeLayer === m.id ? theme.text : theme.muted,
                    background: activeLayer === m.id ? theme.hover : 'transparent',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div data-guide="year-scale">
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
            </div>

            {/* Search */}
            <input
              data-guide="search"
              type="text"
              placeholder="Filter roles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full text-[12px] px-2 py-1.5 outline-none rounded"
              style={{ background: theme.inputBg, color: theme.text, border: `1px solid ${theme.border}` }}
            />
            {searchQuery.trim() && <div className="search-results" aria-label="Matching roles">
              {cropMatches.map(({ parentId, profile }) => <button key={parentId + profile.id}
                onClick={() => selectCrop(parentId, profile.id)}>{profile.name} · Crop profile</button>)}
              {filteredOccupations.slice(0, 8).map(o => <button key={o.id} onClick={() => handleSelect(o.id)}>{o.title}</button>)}
              {!filteredOccupations.length && <span>No matching roles.</span>}
              {filteredOccupations.length > 8 && <span>Showing 8 of {filteredOccupations.length} matches</span>}
            </div>}

            <label className="sector-select">Browse a sector
              <select value={selectedDivision ?? ''} onChange={e => { if (e.target.value) selectDivision(Number(e.target.value)); }}>
                <option value="">Choose sector</option>
                {ncoDivisions.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </label>

            <details className="sidebar-section">
              <summary>Map statistics</summary>
              <div className="sidebar-section-body space-y-3">
            {/* Inline stats */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span style={{ color: theme.muted }}>Total Jobs</span>
                <span style={{ color: theme.text }}><Odometer value={totalWorkforce.toFixed(2)} /> Cr <span style={{ color: theme.faint }}>of 147.7 Cr</span></span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span style={{ color: theme.muted }}>Weighted Avg</span>
                <span style={{ color: theme.text }}><Odometer value={weightedAvg} /></span>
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

              </div>
            </details>
            <details className="sidebar-section">
              <summary>Filters &amp; color legend{tierFilter ? ' · Active' : ''}</summary>
              <div className="sidebar-section-body space-y-3">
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
              </div>
            </details>

            {/* Footer */}
            <div className="pt-2 border-t flex items-center justify-between text-[10px]" style={{ borderColor: theme.border }}>
              <button onClick={scrollToAbout} className="hover:opacity-80 transition-opacity" style={{ color: theme.faint }}>About &amp; Data</button>
              <a
                href="https://github.com/DarshK18/India-Job-Market-Visualizer.git"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-80 transition-opacity"
                style={{ color: theme.faint }}
              >
                GitHub
              </a>
              <button onClick={() => exportPromptMd(INDIA_OCCUPATIONS, year)} className="hover:opacity-80 transition-opacity" style={{ color: theme.faint }}>Export</button>
            </div>
          </div>
        )}
      </aside>

      {/* ── Right Main Area ── */}
      <main ref={mainRef} className="flex-1 h-full overflow-y-auto relative">
        {compareOpen ? <CompareView compareList={compareList} occupations={INDIA_OCCUPATIONS} year={year}
          onRemove={toggleCompare} onBackToMap={() => setCompareOpen(false)} /> : <>
        <section className="market-hero">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot" /> INDIA LABOUR INTELLIGENCE</div>
            <h2><TextDecoder text="Job Market Explorer" /></h2>
            <p>Explore occupations, AI exposure and hiring projections across India.</p>
            <div className="hero-stats">
              <span><b><Odometer value={String(INDIA_OCCUPATIONS.length)} /></b> roles</span>
              <span><b><Odometer value={totalWorkforce.toFixed(2)} /></b> Cr workers</span>
              <span><b>{year}</b> forecast</span>
            </div>
          </div>
          <InsightCarousel activeLayer={activeLayer} onLayer={layer => { setActiveLayer(layer); notify('Map layer updated'); }} />
        </section>
        <AgentImpactBrief />
        <div id="exploration-panel">
          {selectedDivision !== null && <SectorBrowser divisionId={selectedDivision} occupations={INDIA_OCCUPATIONS}
            onSelect={handleSelect} onCrop={selectCrop} onClose={() => setSelectedDivision(null)} />}
          {selectedId && getAgricultureGroup(selectedId) && <AgricultureExplorer
            key={selectedId} parentId={selectedId} cropId={selectedCrop} onCrop={setSelectedCrop} />}
          {selectedId && getAgricultureWorkProfile(selectedId) && <section className="crop-explorer">
            <div className="crop-kicker">AGRICULTURE EXPLORER</div>
            <h2>{selectedOccupation?.title}</h2>
            <p className="crop-intro">{getAgricultureWorkProfile(selectedId)!.work}</p>
            <details><summary className="crop-expand">Want an in-depth breakdown?</summary>
              <CropDetailContent profile={getAgricultureWorkProfile(selectedId)!} />
            </details>
          </section>}
        </div>
        <div className="map-heading"><div><Layers3 size={16} /><strong>Workforce map</strong></div><span>Select a tile or sector heading</span></div>
        <div className="map-color-key"><span>Color scale</span><ColorLegend layer={activeLayer} theme={theme} /></div>
        <div className="map-canvas relative" data-guide="map">
          <CanvasTreemap
            occupations={filteredOccupations}
            activeLayer={activeLayer}
            year={year}
            areaScale={areaScale}
            selectedId={selectedId}
            onSelect={handleSelect}
            onSelectDivision={selectDivision}
            compareList={compareList}
            onCompare={toggleCompare}
            onHover={handleHover}
            bgColor={theme.bg}
          />
        </div>

        <EditorialAboutSection dark={dark} />
        </>}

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

      <JobVisualizerChatbot onSelectOccupation={handleSelect} dark={dark} onNotify={notify} />
      {guideOpen && <IntroGuideModal open={guideOpen} onClose={closeGuide} onNavigate={prepareGuideStep} />}
      {wipe && <div aria-hidden="true" className={`theme-wipe ${dark ? 'wipe-dark' : 'wipe-light'}`} />}
      {stack}
    </div>
  );
}
