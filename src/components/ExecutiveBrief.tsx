import { useMemo, useState } from 'react';
import { TrendingDown, Sparkles, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import type { Occupation, Year } from '../types';
import { getOutlookColor, getExposureColor } from '../lib/colors';
import { formatWorkforce, formatPay, formatPercent } from '../lib/format';

interface Props {
  occupations: Occupation[];
  year: Year;
  onSelect: (id: string) => void;
  onOutlookFilter: (min: number, max: number) => void;
  onClearOutlookFilter: () => void;
  activeOutlookRange: { min: number; max: number } | null;
}

const INDIA_POPULATION = 147.7;

const BRACKETS = [
  { label: '< -10%', min: -Infinity, max: -10, color: '#DC2626' },
  { label: '-10% to 0%', min: -10, max: 0, color: '#EF4444' },
  { label: '0% to +5%', min: 0, max: 5, color: '#F59E0B' },
  { label: '+5% to +15%', min: 5, max: 15, color: '#14B8A6' },
  { label: '> +15%', min: 15, max: Infinity, color: '#4F46E5' },
];

const TIERS = [
  { label: 'Declining', sub: '< 0%', min: -Infinity, max: 0, color: '#DC2626' },
  { label: 'Slow / Flat', sub: '0% to +5%', min: 0, max: 5, color: '#F59E0B' },
  { label: 'Growing', sub: '+5% to +15%', min: 5, max: 15, color: '#14B8A6' },
  { label: 'AI Boom', sub: '> +15%', min: 15, max: Infinity, color: '#4F46E5' },
];

const PAY_TIERS = [
  { label: '< ₹3L', min: 0, max: 3 },
  { label: '₹3–8L', min: 3, max: 8 },
  { label: '₹8–18L', min: 8, max: 18 },
  { label: '₹18L+', min: 18, max: Infinity },
];

export default function ExecutiveBrief({
  occupations, year, onSelect, onOutlookFilter, onClearOutlookFilter, activeOutlookRange,
}: Props) {
  const [expandedPreset, setExpandedPreset] = useState<number | null>(null);

  const totalWf = occupations.reduce((s, o) => s + o.workforceCrore, 0);
  const popShare = totalWf > 0 ? (totalWf / INDIA_POPULATION) * 100 : 0;

  const weightedOutlook = useMemo(() => {
    if (totalWf === 0) return 0;
    return occupations.reduce(
      (s, o) => s + (year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028) * o.workforceCrore, 0,
    ) / totalWf;
  }, [occupations, year, totalWf]);

  const weightedExposure = useMemo(() => {
    if (totalWf === 0) return 0;
    return occupations.reduce(
      (s, o) => s + (year === 2027 ? o.aiExposure2027 : o.aiExposure2028) * o.workforceCrore, 0,
    ) / totalWf;
  }, [occupations, year, totalWf]);

  const formalUrbanExposure = useMemo(() => {
    const formal = occupations.filter(
      o => o.formality === 'Regular Salaried' || o.formality === 'Formal White-Collar',
    );
    const tw = formal.reduce((s, o) => s + o.workforceCrore * o.urbanShare, 0);
    if (tw === 0) return 0;
    return formal.reduce(
      (s, o) => s + (year === 2027 ? o.aiExposure2027 : o.aiExposure2028) * o.workforceCrore * o.urbanShare, 0,
    ) / tw;
  }, [occupations, year]);

  const bracketData = useMemo(() => BRACKETS.map(b => {
    const wf = occupations
      .filter(o => {
        const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
        return outlook >= b.min && outlook < b.max;
      })
      .reduce((s, o) => s + o.workforceCrore, 0);
    return { ...b, workforce: wf };
  }), [occupations, year]);

  const maxBracketWf = Math.max(...bracketData.map(b => b.workforce), 0.01);

  const tierData = useMemo(() => TIERS.map(t => {
    const subset = occupations.filter(o => {
      const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
      return outlook >= t.min && outlook < t.max;
    });
    const wf = subset.reduce((s, o) => s + o.workforceCrore, 0);
    const avgPay = wf > 0 ? subset.reduce((s, o) => s + o.medianPayLpa * o.workforceCrore, 0) / wf : 0;
    const share = totalWf > 0 ? (wf / totalWf) * 100 : 0;
    return { ...t, workforce: wf, avgPay, share, count: subset.length };
  }), [occupations, year, totalWf]);

  const payTierData = useMemo(() => PAY_TIERS.map(pt => {
    const subset = occupations.filter(o => o.medianPayLpa >= pt.min && o.medianPayLpa < pt.max);
    const tw = subset.reduce((s, o) => s + o.workforceCrore, 0);
    const exp = tw > 0 ? subset.reduce(
      (s, o) => s + (year === 2027 ? o.aiExposure2027 : o.aiExposure2028) * o.workforceCrore, 0,
    ) / tw : 0;
    return { ...pt, exposure: exp, workforce: tw, count: subset.length };
  }), [occupations, year]);

  const presets = useMemo(() => {
    const getExp = (o: Occupation) => year === 2027 ? o.aiExposure2027 : o.aiExposure2028;
    const getOutlook = (o: Occupation) => year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
    const getVerdict = (o: Occupation) => year === 2027 ? o.verdict2027 : o.verdict2028;
    return [
      { label: 'Top 5 Most Disrupted', icon: TrendingDown, color: '#BE123C',
        list: occupations.filter(o => getVerdict(o) === 'Disrupted').sort((a, b) => getExp(b) - getExp(a)).slice(0, 5) },
      { label: 'Fastest Growing AI-Native', icon: Sparkles, color: '#4F46E5',
        list: occupations.filter(o => getVerdict(o) === 'Emerging').sort((a, b) => getOutlook(b) - getOutlook(a)).slice(0, 5) },
      { label: 'Largest Insulated Cushions', icon: Shield, color: '#15803D',
        list: occupations.filter(o => getVerdict(o) === 'Insulated').sort((a, b) => b.workforceCrore - a.workforceCrore).slice(0, 5) },
      { label: 'Highest AI Wage Premium', icon: TrendingUp, color: '#0891B2',
        list: occupations.filter(o => getVerdict(o) === 'Improved').sort((a, b) => (b.aiWagePremiumPct ?? 0) - (a.aiWagePremiumPct ?? 0)).slice(0, 5) },
    ];
  }, [occupations, year]);

  const isRangeActive = (min: number, max: number) =>
    activeOutlookRange !== null && activeOutlookRange.min === min && activeOutlookRange.max === max;

  const handleFilterClick = (min: number, max: number) => {
    if (isRangeActive(min, max)) onClearOutlookFilter();
    else onOutlookFilter(min, max);
  };

  if (occupations.length === 0) {
    return (
      <div className="px-4 py-8 text-center">
        <p className="text-[#64748B] text-sm">No occupations match your filters.</p>
      </div>
    );
  }

  return (
    <div className="px-3 py-3 space-y-4">
      {/* ── Top Stat Row ── */}
      <div className="grid grid-cols-3 gap-2">
        {/* Total Jobs */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2">
          <div className="text-[8px] uppercase tracking-wider text-[#64748B]">Jobs Shown</div>
          <div className="text-base font-mono tabular-nums font-bold text-[#F1F5F9] leading-tight mt-0.5">
            {formatWorkforce(totalWf)}
          </div>
          <div className="text-[8px] text-[#475569] mt-0.5">
            {occupations.length} roles · {popShare.toFixed(1)}% of {INDIA_POPULATION} Cr
          </div>
        </div>
        {/* Weighted Outlook */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2">
          <div className="text-[8px] uppercase tracking-wider text-[#64748B]">Avg Outlook</div>
          <div className="text-base font-mono tabular-nums font-bold leading-tight mt-0.5" style={{ color: getOutlookColor(weightedOutlook) }}>
            {weightedOutlook >= 0 ? '+' : ''}{weightedOutlook.toFixed(1)}%
          </div>
          <div className="text-[8px] text-[#475569] mt-0.5">{year} weighted</div>
        </div>
        {/* Weighted AI Exposure */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2">
          <div className="text-[8px] uppercase tracking-wider text-[#64748B]">AI Exposure</div>
          <div className="text-base font-mono tabular-nums font-bold leading-tight mt-0.5" style={{ color: getExposureColor(weightedExposure) }}>
            {weightedExposure.toFixed(1)}<span className="text-[10px] text-[#64748B]">/10</span>
          </div>
          <div className="text-[8px] mt-0.5 inline-flex items-center gap-1 px-1 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono">
            Urban: {formalUrbanExposure.toFixed(1)}/10
          </div>
        </div>
      </div>

      {/* ── Outlook Histogram ── */}
      <div>
        <div className="text-[9px] uppercase tracking-wider text-[#64748B] mb-1.5 flex items-center justify-between">
          <span>Jobs by Outlook Bracket</span>
          {activeOutlookRange && (
            <button onClick={onClearOutlookFilter} className="text-[8px] text-cyan-400 hover:text-cyan-300">× Clear</button>
          )}
        </div>
        <div className="space-y-1">
          {bracketData.map((b, i) => {
            const active = isRangeActive(b.min, b.max);
            const pct = (b.workforce / maxBracketWf) * 100;
            return (
              <button
                key={i}
                onClick={() => handleFilterClick(b.min, b.max)}
                className="w-full flex items-center gap-2 group"
              >
                <span className="text-[8px] font-mono text-[#64748B] w-14 text-right shrink-0">{b.label}</span>
                <div className="flex-1 h-3.5 bg-[#0F1520] rounded-sm overflow-hidden border border-[#1E2738]">
                  <div
                    className="h-full rounded-sm transition-all"
                    style={{ width: `${pct}%`, background: b.color, opacity: active ? 1 : 0.7 }}
                  />
                </div>
                <span className="text-[8px] font-mono tabular-nums text-[#94A3B8] w-10 shrink-0">{formatWorkforce(b.workforce)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Outlook Tiers Table ── */}
      <div>
        <div className="text-[9px] uppercase tracking-wider text-[#64748B] mb-1.5">Outlook Tiers — Click to Filter</div>
        <div className="space-y-0.5">
          {tierData.map((t, i) => {
            const active = isRangeActive(t.min, t.max);
            return (
              <button
                key={i}
                onClick={() => handleFilterClick(t.min, t.max)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors text-left ${
                  active ? 'bg-[#1E2738]' : 'hover:bg-[#0F1520]'
                }`}
              >
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: t.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-medium text-[#F1F5F9] truncate">{t.label}</div>
                  <div className="text-[8px] text-[#475569]">{t.sub}</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-mono tabular-nums text-[#94A3B8]">{formatWorkforce(t.workforce)}</div>
                  <div className="text-[8px] text-[#475569]">{t.share.toFixed(0)}% · {formatPay(t.avgPay)}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Pay × AI Exposure Mini-Bars ── */}
      <div>
        <div className="text-[9px] uppercase tracking-wider text-[#64748B] mb-1.5">AI Exposure by Pay Tier</div>
        <div className="space-y-1">
          {payTierData.map((pt, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[8px] font-mono text-[#64748B] w-12 shrink-0">{pt.label}</span>
              <div className="flex-1 h-2.5 bg-[#0F1520] rounded-sm overflow-hidden border border-[#1E2738]">
                <div
                  className="h-full rounded-sm transition-all"
                  style={{ width: `${pt.exposure * 10}%`, background: getExposureColor(pt.exposure) }}
                />
              </div>
              <span className="text-[8px] font-mono tabular-nums w-8 shrink-0" style={{ color: getExposureColor(pt.exposure) }}>
                {pt.exposure.toFixed(1)}
              </span>
            </div>
          ))}
        </div>
        <p className="text-[8px] text-[#475569] mt-1">Higher-paying digital roles face higher AI exposure.</p>
      </div>

      {/* ── India: Before AI vs. After AI ── */}
      <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2.5">
        <div className="text-[9px] uppercase tracking-wider text-[#64748B] mb-2">India: Before AI vs. After AI</div>
        <div className="grid grid-cols-2 gap-2">
          {/* Column A — Before */}
          <div className="rounded-md border border-[#1E2738] bg-[#0B0E14] p-2 space-y-1.5">
            <div>
              <div className="text-[10px] font-semibold text-[#94A3B8]">Before GenAI</div>
              <div className="text-[8px] text-[#475569]">2022–2024 Baseline</div>
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">Population</span>
                <span className="font-mono text-[#94A3B8]">~143.8 Cr</span>
              </div>
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">Workforce</span>
                <span className="font-mono text-[#94A3B8]">~61 Cr</span>
              </div>
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">AI Task Auto.</span>
                <span className="font-mono text-[#94A3B8]">&lt; 8%</span>
              </div>
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">AI in JDs</span>
                <span className="font-mono text-[#94A3B8]">~1–3%</span>
              </div>
            </div>
            <p className="text-[8px] text-[#475569] leading-relaxed">
              IT/BPO linear headcount model — freshers & L1 seats scaled directly with revenue.
            </p>
          </div>
          {/* Column B — After */}
          <div className="rounded-md border border-cyan-500/20 bg-cyan-500/[0.03] p-2 space-y-1.5">
            <div>
              <div className="text-[10px] font-semibold text-[#F1F5F9]">After AI Adoption</div>
              <div className="text-[8px] text-cyan-400/60">2027–2028 Projection</div>
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">Population</span>
                <span className="font-mono text-[#F1F5F9]">147.7 Cr+</span>
              </div>
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">Workforce</span>
                <span className="font-mono text-[#F1F5F9]">64.33 Cr</span>
              </div>
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">Tasks Auto.</span>
                <span className="font-mono text-[#F1F5F9]">24%</span>
              </div>
              <div className="flex justify-between text-[9px]">
                <span className="text-[#64748B]">AI-Augmented</span>
                <span className="font-mono text-[#F1F5F9]">42%</span>
              </div>
            </div>
            <p className="text-[8px] text-[#94A3B8] leading-relaxed">
              ~20L routine digital roles at risk vs. ~40L new AI/GCC/infra roles. 28% AI wage premium. 80L–1Cr reskilling wave. Physical/agri base (~70%+) insulated.
            </p>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-[#1E2738] text-[8px] text-[#475569]">
          Source: Dec 2026 Parliamentary Report · NITI Aayog · NASSCOM
        </div>
      </div>

      {/* ── Quick-Jump Presets ── */}
      <div>
        <div className="text-[9px] uppercase tracking-wider text-[#64748B] mb-1.5">Quick-Jump Presets</div>
        <div className="space-y-1.5">
          {presets.map((preset, i) => {
            const Icon = preset.icon;
            const isExpanded = expandedPreset === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setExpandedPreset(isExpanded ? null : i)}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg border transition-colors text-left"
                  style={{
                    borderColor: isExpanded ? preset.color + '66' : '#1E2738',
                    background: isExpanded ? preset.color + '11' : '#0F1520',
                  }}
                >
                  <Icon size={13} style={{ color: preset.color }} />
                  <span className="text-[10px] font-medium text-[#F1F5F9] flex-1">{preset.label}</span>
                  <span className="text-[9px] text-[#64748B]">{preset.list.length}</span>
                </button>
                {isExpanded && preset.list.length > 0 && (
                  <div className="mt-0.5 space-y-0.5 pl-2.5">
                    {preset.list.map((occ, j) => (
                      <button
                        key={occ.id}
                        onClick={() => { onSelect(occ.id); setExpandedPreset(null); }}
                        className="w-full flex items-center gap-2 px-2 py-1 rounded text-left hover:bg-[#1E2738] transition-colors group"
                      >
                        <span className="text-[9px] font-mono text-[#64748B] w-3 text-right">{j + 1}</span>
                        <span className="text-[10px] text-[#94A3B8] group-hover:text-[#F1F5F9] flex-1 truncate">{occ.title}</span>
                        <ArrowRight size={11} className="text-[#64748B] group-hover:text-[#F1F5F9] shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
