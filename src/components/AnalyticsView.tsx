import { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Occupation, Year } from '../types';
import { getVerdictColor } from '../lib/colors';
import { formatWorkforce, formatPercent, formatPay } from '../lib/format';
import NationalBenchmarksBar from './NationalBenchmarksBar';

interface AnalyticsViewProps {
  occupations: Occupation[];
  year: Year;
  onSelect: (id: string) => void;
  onBackToMap: () => void;
}

export default function AnalyticsView({ occupations, year, onSelect, onBackToMap }: AnalyticsViewProps) {
  const getExposure = (o: Occupation) => (year === 2027 ? o.aiExposure2027 : o.aiExposure2028);
  const getVerdict = (o: Occupation) => (year === 2027 ? o.verdict2027 : o.verdict2028);
  const getOutlook = (o: Occupation) => (year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028);

  // Scatter plot dimensions
  const W = 560;
  const H = 380;
  const margin = { top: 20, right: 30, bottom: 45, left: 50 };
  const plotW = W - margin.left - margin.right;
  const plotH = H - margin.top - margin.bottom;

  const maxPay = Math.max(...occupations.map(o => o.medianPayLpa), 30);
  const maxWf = Math.max(...occupations.map(o => o.workforceCrore));

  const xScale = (x: number) => margin.left + (x / 10) * plotW;
  const yScale = (y: number) => margin.top + plotH - (Math.log(y + 1) / Math.log(maxPay + 1)) * plotH;
  const rScale = (w: number) => Math.max(5, Math.sqrt(w / maxWf) * 28);

  // Sector outlook aggregation
  const sectorData = useMemo(() => {
    const map = new Map<string, { sum: number; count: number; workforce: number }>();
    for (const o of occupations) {
      const existing = map.get(o.sector) || { sum: 0, count: 0, workforce: 0 };
      existing.sum += getOutlook(o) * o.workforceCrore;
      existing.count += 1;
      existing.workforce += o.workforceCrore;
      map.set(o.sector, existing);
    }
    return Array.from(map.entries())
      .map(([sector, d]) => ({ sector, avg: d.sum / d.workforce, count: d.count, workforce: d.workforce }))
      .sort((a, b) => b.avg - a.avg);
  }, [occupations, year]);

  const maxSectorOutlook = Math.max(...sectorData.map(s => Math.abs(s.avg)), 20);

  return (
    <div className="flex-1 overflow-auto p-6 bg-[#0B0E14]">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBackToMap} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E2738] transition-colors border border-[#1E2738] mb-4">
          <ArrowLeft size={14} />
          Back to Map
        </button>
        <h2 className="text-lg font-bold text-[#F1F5F9] mb-1">Analytics</h2>
        <p className="text-[11px] text-[#64748B] mb-4">Comparative visualizations across {occupations.length} occupations · Forecast {year}</p>

        <NationalBenchmarksBar />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Scatter: Exposure vs Pay */}
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-4">
            <h3 className="text-[12px] font-semibold text-[#F1F5F9] mb-1">AI Exposure vs Median Pay</h3>
            <p className="text-[10px] text-[#64748B] mb-3">Bubble size = workforce · Color = verdict · Pay axis is log-scaled</p>
            <svg width={W} height={H} className="w-full">
              {/* Grid lines */}
              {[0, 2, 4, 6, 8, 10].map(v => (
                <g key={v}>
                  <line x1={xScale(v)} y1={margin.top} x2={xScale(v)} y2={margin.top + plotH} stroke="#1E2738" strokeWidth={0.5} />
                  <text x={xScale(v)} y={margin.top + plotH + 16} textAnchor="middle" className="fill-[#64748B]" style={{ fontSize: 9, fontFamily: 'monospace' }}>{v}</text>
                </g>
              ))}
              {/* Y axis labels */}
              {[5, 10, 20, 30].map(v => (
                <text key={v} x={margin.left - 8} y={yScale(v) + 3} textAnchor="end" className="fill-[#64748B]" style={{ fontSize: 9, fontFamily: 'monospace' }}>₹{v}L</text>
              ))}
              {/* Axis labels */}
              <text x={margin.left + plotW / 2} y={H - 5} textAnchor="middle" className="fill-[#64748B]" style={{ fontSize: 10 }}>AI Exposure Score (0–10)</text>
              <text x={15} y={margin.top + plotH / 2} textAnchor="middle" transform={`rotate(-90 15 ${margin.top + plotH / 2})`} className="fill-[#64748B]" style={{ fontSize: 10 }}>Median Pay (₹ LPA)</text>

              {/* Bubbles */}
              {occupations.map(o => {
                const cx = xScale(getExposure(o));
                const cy = yScale(o.medianPayLpa);
                const r = rScale(o.workforceCrore);
                const color = getVerdictColor(getVerdict(o));
                return (
                  <g key={o.id} className="cursor-pointer" onClick={() => onSelect(o.id)}>
                    <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity={0.5} stroke={color} strokeWidth={1.5} className="transition-all hover:fill-opacity-80" />
                    {r > 12 && (
                      <text x={cx} y={cy + 3} textAnchor="middle" className="fill-white pointer-events-none" style={{ fontSize: 8, fontWeight: 600 }}>
                        {o.workforceCrore >= 1 ? `${o.workforceCrore.toFixed(0)}Cr` : `${Math.round(o.workforceCrore * 100)}L`}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Sector outlook bars */}
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-4">
            <h3 className="text-[12px] font-semibold text-[#F1F5F9] mb-1">Hiring Outlook by Sector</h3>
            <p className="text-[10px] text-[#64748B] mb-3">Workforce-weighted average hiring outlook %</p>
            <div className="space-y-2">
              {sectorData.map(s => {
                const pct = (s.avg / maxSectorOutlook) * 50;
                const isPositive = s.avg >= 0;
                return (
                  <div key={s.sector} className="flex items-center gap-2">
                    <div className="w-40 shrink-0 text-[10px] text-[#94A3B8] truncate">{s.sector}</div>
                    <div className="flex-1 flex items-center relative h-5">
                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#1E2738]" />
                      <div
                        className="h-3 rounded-sm absolute"
                        style={{
                          left: isPositive ? '50%' : `${50 - pct}%`,
                          width: `${Math.abs(pct)}%`,
                          backgroundColor: isPositive ? '#15803D' : '#DC2626',
                        }}
                      />
                      <span className="absolute font-mono text-[9px] tabular-nums" style={{
                        left: isPositive ? `calc(50% + ${pct}% + 4px)` : `calc(50% - ${pct}% - 4px)`,
                        transform: isPositive ? 'none' : 'translateX(-100%)',
                        color: isPositive ? '#4ADE80' : '#F87171',
                      }}>
                        {formatPercent(Math.round(s.avg))}
                      </span>
                    </div>
                    <div className="w-12 shrink-0 text-right font-mono text-[9px] text-[#64748B] tabular-nums">{formatWorkforce(s.workforce)}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2027 vs 2028 exposure comparison */}
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-4 lg:col-span-2">
            <h3 className="text-[12px] font-semibold text-[#F1F5F9] mb-1">2027 → 2028 AI Exposure Trajectory</h3>
            <p className="text-[10px] text-[#64748B] mb-3">Each line connects an occupation's 2027 score to its 2028 forecast</p>
            <div className="space-y-1.5">
              {[...occupations].sort((a, b) => b.aiExposure2028 - a.aiExposure2028).map(o => {
                const x27 = (o.aiExposure2027 / 10) * 100;
                const x28 = (o.aiExposure2028 / 10) * 100;
                const delta = o.aiExposure2028 - o.aiExposure2027;
                return (
                  <div key={o.id} className="flex items-center gap-3 group cursor-pointer hover:bg-[#0B0E14] rounded px-2 py-1 -mx-2" onClick={() => onSelect(o.id)}>
                    <div className="w-36 shrink-0 text-[10px] text-[#94A3B8] truncate group-hover:text-[#F1F5F9]">{o.title}</div>
                    <div className="flex-1 relative h-5">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full h-px bg-[#1E2738]" />
                      </div>
                      <div className="absolute top-1/2 -translate-y-1/2 h-0.5 rounded-full" style={{
                        left: `${Math.min(x27, x28)}%`,
                        width: `${Math.abs(x28 - x27)}%`,
                        backgroundColor: delta > 0 ? '#EA580C' : '#475569',
                      }} />
                      <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#475569]" style={{ left: `${x27}%`, transform: 'translate(-50%, -50%)' }} />
                      <div className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full" style={{ left: `${x28}%`, transform: 'translate(-50%, -50%)', backgroundColor: getVerdictColor(getVerdict(o)) }} />
                    </div>
                    <div className="w-20 shrink-0 text-right">
                      <span className="font-mono text-[10px] text-[#F1F5F9] tabular-nums">{o.aiExposure2027.toFixed(1)}→{o.aiExposure2028.toFixed(1)}</span>
                      <span className="font-mono text-[9px] tabular-nums ml-1" style={{ color: delta > 0 ? '#EA580C' : '#64748B' }}>
                        {delta >= 0 ? '+' : ''}{delta.toFixed(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-3 pt-2 border-t border-[#1E2738]">
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#475569]" /><span className="text-[9px] text-[#64748B]">2027</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0891B2]" /><span className="text-[9px] text-[#64748B]">2028 (verdict-colored)</span></div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#EA580C]" /><span className="text-[9px] text-[#64748B]">Increasing exposure</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
