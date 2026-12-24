import { GitCompareArrows, X, TrendingUp, TrendingDown, ArrowLeft } from 'lucide-react';
import type { Occupation, Year } from '../types';
import { getVerdictColor, getExposureColor } from '../lib/colors';
import { formatWorkforce, formatPay, formatPercent, getVerdictPill } from '../lib/format';

interface CompareViewProps {
  compareList: string[];
  occupations: Occupation[];
  year: Year;
  onRemove: (id: string) => void;
  onBackToMap: () => void;
}

export default function CompareView({ compareList, occupations, year, onRemove, onBackToMap }: CompareViewProps) {
  const items = compareList
    .map(id => occupations.find(o => o.id === id))
    .filter((o): o is Occupation => o !== undefined);

  if (items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0B0E14]">
        <div className="text-center max-w-md">
          <GitCompareArrows size={40} className="text-[#1E2738] mx-auto mb-4" />
          <p className="text-[#94A3B8] text-sm font-medium mb-2">No occupations pinned for comparison</p>
          <p className="text-[#64748B] text-xs leading-relaxed mb-4">
            Return to the treemap, click any occupation tile, and use the "Add to Compare" button in the inspector panel to pin up to 3 roles side-by-side.
          </p>
          <button onClick={onBackToMap} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E2738] transition-colors border border-[#1E2738]">
            <ArrowLeft size={14} />
            Back to Map
          </button>
        </div>
      </div>
    );
  }

  const metrics: { key: string; label: string; getVal: (o: Occupation) => string; getColor?: (o: Occupation) => string }[] = [
    { key: 'workforce', label: 'Workforce', getVal: o => formatWorkforce(o.workforceCrore) },
    { key: 'pay', label: 'Median Pay', getVal: o => formatPay(o.medianPayLpa) },
    { key: 'urban', label: 'Urban Share', getVal: o => `${(o.urbanShare * 100).toFixed(0)}%` },
    { key: 'rural', label: 'Rural Share', getVal: o => `${(o.ruralShare * 100).toFixed(0)}%` },
    { key: 'formality', label: 'Formality', getVal: o => o.formality },
    { key: 'education', label: 'Education', getVal: o => o.education },
    {
      key: 'exposure27',
      label: 'AI Exposure 2027',
      getVal: o => `${o.aiExposure2027.toFixed(1)}/10`,
      getColor: o => getExposureColor(o.aiExposure2027),
    },
    {
      key: 'exposure28',
      label: 'AI Exposure 2028',
      getVal: o => `${o.aiExposure2028.toFixed(1)}/10`,
      getColor: o => getExposureColor(o.aiExposure2028),
    },
    {
      key: 'outlook27',
      label: 'Hiring Outlook 2027',
      getVal: o => formatPercent(o.hiringOutlook2027),
      getColor: o => (o.hiringOutlook2027 >= 0 ? '#4ADE80' : '#F87171'),
    },
    {
      key: 'outlook28',
      label: 'Hiring Outlook 2028',
      getVal: o => formatPercent(o.hiringOutlook2028),
      getColor: o => (o.hiringOutlook2028 >= 0 ? '#4ADE80' : '#F87171'),
    },
  ];

  return (
    <div className="flex-1 overflow-auto p-6 bg-[#0B0E14]">
      <div className="max-w-5xl mx-auto">
        <button onClick={onBackToMap} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E2738] transition-colors border border-[#1E2738] mb-4">
          <ArrowLeft size={14} />
          Back to Map
        </button>
        <div className="flex items-center gap-2 mb-1">
          <GitCompareArrows size={18} className="text-[#94A3B8]" />
          <h2 className="text-lg font-bold text-[#F1F5F9]">Side-by-Side Comparison</h2>
        </div>
        <p className="text-[11px] text-[#64748B] mb-6">{items.length} of 3 occupations pinned · Forecast {year}</p>

        {/* Comparison cards */}
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))' }}>
          {items.map(o => {
            const verdict = year === 2027 ? o.verdict2027 : o.verdict2028;
            const outlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
            return (
              <div key={o.id} className="bg-[#111622] border border-[#1E2738] rounded-lg overflow-hidden">
                {/* Card header */}
                <div className="p-3 border-b border-[#1E2738]" style={{ borderTop: `3px solid ${getVerdictColor(verdict)}` }}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold text-[#F1F5F9] leading-tight">{o.title}</h3>
                      <span className="font-mono text-[9px] text-[#64748B]">NCO-{o.ncoCode}</span>
                    </div>
                    <button onClick={() => onRemove(o.id)} className="text-[#475569] hover:text-[#F87171] transition-colors shrink-0">
                      <X size={14} />
                    </button>
                  </div>
                  <span
                    className="inline-block mt-2 text-[8px] font-bold px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: getVerdictColor(verdict) + '1A',
                      color: getVerdictColor(verdict),
                    }}
                  >
                    {getVerdictPill(verdict)}
                  </span>
                </div>

                {/* Metrics */}
                <div className="p-3 space-y-2">
                  {metrics.map(m => (
                    <div key={m.key}>
                      <div className="text-[8px] text-[#475569] uppercase tracking-wider mb-0.5">{m.label}</div>
                      <div
                        className="font-mono text-[11px] font-medium tabular-nums"
                        style={{ color: m.getColor ? m.getColor(o) : '#F1F5F9' }}
                      >
                        {m.getVal(o)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Outlook summary */}
                <div className="px-3 pb-3">
                  <div className="flex items-center gap-1.5 bg-[#0B0E14] rounded-md px-2 py-1.5">
                    {outlook >= 0 ? <TrendingUp size={12} className="text-[#4ADE80]" /> : <TrendingDown size={12} className="text-[#F87171]" />}
                    <span className="text-[10px] text-[#64748B]">Net Outlook:</span>
                    <span className="font-mono text-[11px] font-bold tabular-nums" style={{ color: outlook >= 0 ? '#4ADE80' : '#F87171' }}>
                      {formatPercent(outlook)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison table */}
        <div className="mt-6 bg-[#111622] border border-[#1E2738] rounded-lg overflow-hidden">
          <h3 className="text-[12px] font-semibold text-[#F1F5F9] p-3 border-b border-[#1E2738]">Metric Comparison Table</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="border-b border-[#1E2738]">
                  <th className="text-left p-2.5 text-[9px] text-[#64748B] uppercase tracking-wider font-medium">Metric</th>
                  {items.map(o => (
                    <th key={o.id} className="text-right p-2.5 text-[10px] text-[#F1F5F9] font-semibold">{o.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2738]">
                {metrics.map(m => (
                  <tr key={m.key} className="hover:bg-[#0B0E14]">
                    <td className="p-2.5 text-[10px] text-[#64748B]">{m.label}</td>
                    {items.map(o => (
                      <td key={o.id} className="text-right p-2.5 font-mono tabular-nums" style={{ color: m.getColor ? m.getColor(o) : '#F1F5F9' }}>
                        {m.getVal(o)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
