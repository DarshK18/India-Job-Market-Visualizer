import { Plus, Check, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { Occupation, Year } from '../types';
import { getVerdictColor, getExposureColor } from '../lib/colors';
import { formatWorkforce, formatPay, formatPercent, getVerdictPill } from '../lib/format';

interface OccupationDetailProps {
  occupation: Occupation;
  year: Year;
  compareList: string[];
  onCompare: (id: string) => void;
}

function MetricRow({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-[10px] text-[#64748B] uppercase tracking-wider">{label}</span>
      <div className="text-right">
        <span className="font-mono text-[12px] text-[#F1F5F9] tabular-nums font-medium">{value}</span>
        {sub && <div className="text-[9px] text-[#475569]">{sub}</div>}
      </div>
    </div>
  );
}

function ExposureBar({ score }: { score: number }) {
  return (
    <div className="h-1.5 rounded-full bg-[#0B0E14] overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${(score / 10) * 100}%`,
          backgroundColor: getExposureColor(score),
        }}
      />
    </div>
  );
}

export default function OccupationDetail({ occupation: o, year, compareList, onCompare }: OccupationDetailProps) {
  const isComparing = compareList.includes(o.id);
  const verdict = year === 2027 ? o.verdict2027 : o.verdict2028;
  const exposure = year === 2027 ? o.aiExposure2027 : o.aiExposure2028;
  const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
  const exposureDelta = o.aiExposure2028 - o.aiExposure2027;
  const outlookDelta = o.hiringOutlook2028 - o.hiringOutlook2027;

  const OutlookIcon = outlook >= 0 ? TrendingUp : TrendingDown;

  return (
    <div className="p-4 space-y-4">
      {/* Title block */}
      <div>
        <h3 className="text-[15px] font-bold text-[#F1F5F9] leading-tight">{o.title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-mono text-[10px] text-[#64748B]">NCO-{o.ncoCode}</span>
          <span className="text-[10px] text-[#475569]">·</span>
          <span className="text-[10px] text-[#64748B]">{o.divisionName}</span>
        </div>
        <span className="text-[10px] text-[#475569]">{o.sector}</span>
      </div>

      {/* Verdict pill */}
      <div
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold"
        style={{
          backgroundColor: getVerdictColor(verdict) + '1A',
          color: getVerdictColor(verdict),
          border: `1px solid ${getVerdictColor(verdict)}44`,
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getVerdictColor(verdict) }} />
        {getVerdictPill(verdict)}
      </div>

      {/* Core metrics */}
      <div className="bg-[#0B0E14] border border-[#1E2738] rounded-lg px-3 py-1 divide-y divide-[#1E2738]">
        <MetricRow label="Workforce" value={formatWorkforce(o.workforceCrore)} sub={`Urban ${(o.urbanShare * 100).toFixed(0)}% · Rural ${(o.ruralShare * 100).toFixed(0)}%`} />
        <MetricRow label="Median Pay" value={formatPay(o.medianPayLpa)} />
        <MetricRow label="Formality" value={o.formality} />
        <MetricRow label="Education" value={o.education} />
      </div>

      {/* AI Exposure */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">AI Exposure</span>
          <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
            2027→2028: {exposureDelta >= 0 ? '+' : ''}{exposureDelta.toFixed(1)}
          </span>
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-[#64748B]">2027</span>
              <span className="font-mono text-[11px] font-bold text-[#F1F5F9] tabular-nums">{o.aiExposure2027.toFixed(1)}/10</span>
            </div>
            <ExposureBar score={o.aiExposure2027} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-[#64748B]">2028</span>
              <span className="font-mono text-[11px] font-bold text-[#F1F5F9] tabular-nums">{o.aiExposure2028.toFixed(1)}/10</span>
            </div>
            <ExposureBar score={o.aiExposure2028} />
          </div>
        </div>
      </div>

      {/* Hiring Outlook */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Hiring Outlook</span>
          <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
            Δ {outlookDelta >= 0 ? '+' : ''}{outlookDelta}pp
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[#0B0E14] border border-[#1E2738] rounded-md px-2.5 py-2">
            <div className="text-[9px] text-[#64748B] uppercase tracking-wider">2027</div>
            <div className="flex items-center gap-1">
              <OutlookIcon size={12} style={{ color: o.hiringOutlook2027 >= 0 ? '#4ADE80' : '#F87171' }} />
              <span className="font-mono text-[14px] font-bold tabular-nums" style={{ color: o.hiringOutlook2027 >= 0 ? '#4ADE80' : '#F87171' }}>
                {formatPercent(o.hiringOutlook2027)}
              </span>
            </div>
          </div>
          <div className="bg-[#0B0E14] border border-[#1E2738] rounded-md px-2.5 py-2">
            <div className="text-[9px] text-[#64748B] uppercase tracking-wider">2028</div>
            <div className="flex items-center gap-1">
              <OutlookIcon size={12} style={{ color: o.hiringOutlook2028 >= 0 ? '#4ADE80' : '#F87171' }} />
              <span className="font-mono text-[14px] font-bold tabular-nums" style={{ color: o.hiringOutlook2028 >= 0 ? '#4ADE80' : '#F87171' }}>
                {formatPercent(o.hiringOutlook2028)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* TL;DR */}
      <div className="bg-[#0B0E14] border border-[#1E2738] rounded-lg p-3">
        <div className="text-[9px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Why AI {verdict === 'Disrupted' ? 'Disrupts' : verdict === 'Improved' ? 'Augments' : verdict === 'Emerging' ? 'Creates' : 'Spares'} This Role</div>
        <p className="text-[11px] text-[#94A3B8] leading-relaxed">{o.tldr}</p>
      </div>

      {/* Task breakdown */}
      {o.taskBreakdown && o.taskBreakdown.length > 0 && (
        <div>
          <div className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">Task Breakdown</div>
          <div className="space-y-1.5">
            {o.taskBreakdown.map(t => (
              <div key={t.task}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] text-[#94A3B8] truncate">{t.task}</span>
                  <span className="font-mono text-[10px] text-[#F1F5F9] tabular-nums shrink-0 ml-2">{t.automationRisk.toFixed(1)}/10</span>
                </div>
                <ExposureBar score={t.automationRisk} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key drivers */}
      {o.keyDrivers && o.keyDrivers.length > 0 && (
        <div>
          <div className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">Key Drivers</div>
          <ul className="space-y-1.5">
            {o.keyDrivers.map(d => (
              <li key={d} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />
                <span className="text-[11px] text-[#94A3B8] leading-relaxed">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Compare button */}
      <button
        onClick={() => onCompare(o.id)}
        disabled={!isComparing && compareList.length >= 3}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-[11px] font-semibold transition-colors border ${
          isComparing
            ? 'bg-[#0891B2]/10 text-[#0891B2] border-[#0891B2]/40'
            : compareList.length >= 3
            ? 'bg-[#0B0E14] text-[#475569] border-[#1E2738] cursor-not-allowed'
            : 'bg-[#0B0E14] text-[#94A3B8] border-[#1E2738] hover:bg-[#1E2738] hover:text-[#F1F5F9]'
        }`}
      >
        {isComparing ? <Check size={13} /> : <Plus size={13} />}
        {isComparing ? 'Pinned for Comparison' : compareList.length >= 3 ? 'Compare List Full (3/3)' : 'Add to Compare'}
      </button>
    </div>
  );
}
