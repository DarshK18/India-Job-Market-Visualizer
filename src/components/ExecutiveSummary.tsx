import { TrendingUp, TrendingDown, Sparkles, ShieldCheck } from 'lucide-react';
import type { Occupation, Year } from '../types';
import { getVerdictColor } from '../lib/colors';
import { formatWorkforce, formatPercent } from '../lib/format';
import { computeKpis } from '../lib/kpi';

interface ExecutiveSummaryProps {
  occupations: Occupation[];
  year: Year;
}

export default function ExecutiveSummary({ occupations, year }: ExecutiveSummaryProps) {
  const kpis = computeKpis(occupations, year);

  const getExposure = (o: Occupation) => (year === 2027 ? o.aiExposure2027 : o.aiExposure2028);
  const getVerdict = (o: Occupation) => (year === 2027 ? o.verdict2027 : o.verdict2028);
  const getOutlook = (o: Occupation) => (year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028);

  const augmented = occupations
    .filter(o => getVerdict(o) === 'Improved' || getVerdict(o) === 'Emerging')
    .sort((a, b) => getExposure(b) - getExposure(a))
    .slice(0, 4);

  const disrupted = occupations
    .filter(o => getVerdict(o) === 'Disrupted')
    .sort((a, b) => getExposure(b) - getExposure(a))
    .slice(0, 4);

  return (
    <div className="p-4 space-y-5">
      {/* Title */}
      <div>
        <h3 className="text-[15px] font-bold text-[#F1F5F9]">India's AI Employment Landscape</h3>
        <p className="text-[11px] text-[#64748B] mt-0.5">Forecast {year} · {occupations.length} occupations shown</p>
      </div>

      {/* Headline stats */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-[#0B0E14] border border-[#1E2738] rounded-lg p-3">
          <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-1">Total Workforce</div>
          <div className="font-mono text-lg font-bold text-[#F1F5F9] tabular-nums">{formatWorkforce(kpis.totalWorkforce)}</div>
          <div className="text-[10px] text-[#64748B] tabular-nums">Urban {(kpis.urbanShare * 100).toFixed(0)}% · Rural {(kpis.ruralShare * 100).toFixed(0)}%</div>
        </div>
        <div className="bg-[#0B0E14] border border-[#334155] rounded-lg p-3">
          <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-1">Weighted Exposure</div>
          <div className="font-mono text-lg font-bold text-[#F1F5F9] tabular-nums">{kpis.weightedExposure.toFixed(1)}<span className="text-[#64748B] text-sm">/10</span></div>
          <div className="text-[10px] text-[#94A3B8] tabular-nums">Formal Urban: {kpis.formalUrbanExposure.toFixed(1)}/10</div>
        </div>
      </div>

      {/* Key insight callout */}
      <div className="bg-[#0B0E14] border border-[#1E2738] rounded-lg p-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Sparkles size={12} className="text-[#CA8A04]" />
          <span className="text-[10px] font-semibold text-[#CA8A04] uppercase tracking-wider">Key Insight</span>
        </div>
        <p className="text-[11px] text-[#94A3B8] leading-relaxed">
          India's employment cushion: <span className="text-[#F1F5F9] font-medium">{(kpis.ruralShare * 100).toFixed(0)}% rural workforce</span> in physically-insulated roles keeps the aggregate AI exposure low ({kpis.weightedExposure.toFixed(1)}/10), even as formal urban white-collar exposure reaches <span className="text-[#EA580C] font-medium">{kpis.formalUrbanExposure.toFixed(1)}/10</span>—a dual-speed economy.
        </p>
      </div>

      {/* Top augmented roles */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <TrendingUp size={12} className="text-[#0891B2]" />
          <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Top Augmented & Emerging</span>
        </div>
        <div className="space-y-1.5">
          {augmented.map(o => (
            <div key={o.id} className="flex items-center justify-between bg-[#0B0E14] border border-[#1E2738] rounded-md px-2.5 py-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: getVerdictColor(getVerdict(o)) }} />
                <span className="text-[11px] text-[#F1F5F9] truncate">{o.title}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">{formatPercent(getOutlook(o))}</span>
                <span className="font-mono text-[11px] font-bold text-[#F1F5F9] tabular-nums">{getExposure(o).toFixed(1)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top disrupted roles */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <TrendingDown size={12} className="text-[#BE123C]" />
          <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">High Disruption Risk</span>
        </div>
        <div className="space-y-1.5">
          {disrupted.map(o => (
            <div key={o.id} className="flex items-center justify-between bg-[#0B0E14] border border-[#1E2738] rounded-md px-2.5 py-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: getVerdictColor(getVerdict(o)) }} />
                <span className="text-[11px] text-[#F1F5F9] truncate">{o.title}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[10px] text-[#F87171] tabular-nums">{formatPercent(getOutlook(o))}</span>
                <span className="font-mono text-[11px] font-bold text-[#F1F5F9] tabular-nums">{getExposure(o).toFixed(1)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data provenance */}
      <div className="border-t border-[#1E2738] pt-3">
        <div className="flex items-center gap-1.5 mb-1">
          <ShieldCheck size={11} className="text-[#475569]" />
          <span className="text-[9px] font-semibold text-[#475569] uppercase tracking-wider">Data Provenance</span>
        </div>
        <p className="text-[10px] text-[#475569] leading-relaxed">
          MoSPI PLFS 2025 & Oct 2026 · NCO-2015 · NITI Aayog · NASSCOM · Naukri JobSpeak · Parliament AI Report Dec 2026. 160 occupations calibrated to 64.33 Cr workforce.
        </p>
      </div>
    </div>
  );
}
