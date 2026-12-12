import type { TooltipData, Year } from '../types';
import { getVerdictColor } from '../lib/colors';
import { formatWorkforce, formatPay, formatPercent, getVerdictPill } from '../lib/format';

export default function Tooltip({ data, year }: { data: TooltipData; year: Year }) {
  const { occupation: o, x, y } = data;
  const TOOLTIP_W = 300;
  const TOOLTIP_H = 260;

  const flipX = x + TOOLTIP_W + 32 > window.innerWidth;
  const flipY = y + TOOLTIP_H + 32 > window.innerHeight;

  const left = flipX ? x - TOOLTIP_W - 16 : x + 16;
  const top = flipY ? y - TOOLTIP_H - 16 : y + 16;

  const verdict = year === 2027 ? o.verdict2027 : o.verdict2028;

  return (
    <div
      className="fixed z-50 pointer-events-none"
      style={{ left, top, width: TOOLTIP_W }}
    >
      <div className="bg-[#111622] border border-[#1E2738] rounded-lg shadow-2xl shadow-black/50 p-3">
        {/* Header */}
        <div className="flex items-start justify-between mb-2 gap-2">
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-[#F1F5F9] leading-tight">{o.title}</div>
            <div className="font-mono text-[10px] text-[#64748B] mt-0.5">
              NCO-{o.ncoCode} · {o.sector}
            </div>
          </div>
          <span
            className="text-[9px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
            style={{
              backgroundColor: getVerdictColor(verdict) + '22',
              color: getVerdictColor(verdict),
              border: `1px solid ${getVerdictColor(verdict)}44`,
            }}
          >
            {getVerdictPill(verdict)}
          </span>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mb-2">
          <div>
            <div className="text-[9px] text-[#475569] uppercase tracking-wider">Workforce</div>
            <div className="font-mono text-[11px] text-[#F1F5F9] tabular-nums">{formatWorkforce(o.workforceCrore)}</div>
          </div>
          <div>
            <div className="text-[9px] text-[#475569] uppercase tracking-wider">Median Pay</div>
            <div className="font-mono text-[11px] text-[#F1F5F9] tabular-nums">{formatPay(o.medianPayLpa)}</div>
          </div>
          <div>
            <div className="text-[9px] text-[#475569] uppercase tracking-wider">AI Exposure 2027</div>
            <div className="font-mono text-[11px] text-[#F1F5F9] tabular-nums">{o.aiExposure2027.toFixed(1)}/10</div>
          </div>
          <div>
            <div className="text-[9px] text-[#475569] uppercase tracking-wider">AI Exposure 2028</div>
            <div className="font-mono text-[11px] text-[#F1F5F9] tabular-nums">{o.aiExposure2028.toFixed(1)}/10</div>
          </div>
          <div>
            <div className="text-[9px] text-[#475569] uppercase tracking-wider">Hiring 2027</div>
            <div className="font-mono text-[11px] tabular-nums" style={{ color: o.hiringOutlook2027 >= 0 ? '#4ADE80' : '#F87171' }}>
              {formatPercent(o.hiringOutlook2027)}
            </div>
          </div>
          <div>
            <div className="text-[9px] text-[#475569] uppercase tracking-wider">Hiring 2028</div>
            <div className="font-mono text-[11px] tabular-nums" style={{ color: o.hiringOutlook2028 >= 0 ? '#4ADE80' : '#F87171' }}>
              {formatPercent(o.hiringOutlook2028)}
            </div>
          </div>
        </div>

        {/* TL;DR */}
        <div className="text-[11px] text-[#94A3B8] leading-relaxed border-t border-[#1E2738] pt-2">
          {o.tldr}
        </div>

        {/* Footer */}
        <div className="text-[10px] text-[#475569] mt-2 border-t border-[#1E2738] pt-1.5">
          Click to inspect full deep-dive →
        </div>
      </div>
    </div>
  );
}
