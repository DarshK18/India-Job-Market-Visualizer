import { useMemo } from 'react';
import { SlidersHorizontal, AlertTriangle, TrendingUp, TrendingDown, ArrowLeft } from 'lucide-react';
import type { Occupation, Year, SimulatorState } from '../types';
import { getExposureColor, getVerdictColor } from '../lib/colors';
import { formatWorkforce, formatPercent } from '../lib/format';

interface SimulatorViewProps {
  occupations: Occupation[];
  year: Year;
  simulatorState: SimulatorState;
  setSimulatorState: (s: SimulatorState) => void;
  onBackToMap: () => void;
}

function Slider({
  label,
  value,
  onChange,
  description,
  color,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  description: string;
  color: string;
}) {
  return (
    <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold text-[#F1F5F9]">{label}</span>
        <span className="font-mono text-[14px] font-bold tabular-nums" style={{ color }}>{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={e => onChange(parseInt(e.target.value))}
        className="w-full"
        style={{ accentColor: color }}
      />
      <p className="text-[10px] text-[#64748B] mt-2 leading-relaxed">{description}</p>
    </div>
  );
}

export default function SimulatorView({ occupations, year, simulatorState, setSimulatorState, onBackToMap }: SimulatorViewProps) {
  const { adoptionRate, automationInvestment, reskillingInvestment } = simulatorState;

  // Calculate adjusted metrics
  const adjusted = useMemo(() => {
    return occupations.map(o => {
      const baseExposure = year === 2027 ? o.aiExposure2027 : o.aiExposure2028;
      const adjustedExposure = Math.min(10, Math.max(0, baseExposure * (0.5 + adoptionRate / 100)));
      const baseOutlook = year === 2027 ? o.hiringOutlook2027 : o.hiringOutlook2028;
      const automationDrag = -(automationInvestment / 100) * 15;
      const reskillingBoost = (reskillingInvestment / 100) * 12;
      const adjustedOutlook = Math.round(baseOutlook + automationDrag + reskillingBoost);

      // Determine adjusted verdict
      let adjustedVerdict: string;
      if (adjustedExposure >= 8 && adjustedOutlook < 0) adjustedVerdict = 'Disrupted';
      else if (adjustedExposure >= 8 && adjustedOutlook >= 0) adjustedVerdict = 'Improved';
      else if (adjustedExposure >= 9) adjustedVerdict = 'Emerging';
      else if (adjustedExposure <= 2) adjustedVerdict = 'Insulated';
      else adjustedVerdict = adjustedOutlook >= 0 ? 'Improved' : 'Disrupted';

      return { ...o, adjustedExposure, adjustedOutlook, adjustedVerdict, baseExposure, baseOutlook };
    });
  }, [occupations, year, adoptionRate, automationInvestment, reskillingInvestment]);

  const totalWf = adjusted.reduce((s, o) => s + o.workforceCrore, 0);
  const disruptedWf = adjusted.filter(o => o.adjustedVerdict === 'Disrupted').reduce((s, o) => s + o.workforceCrore, 0);
  const improvedWf = adjusted.filter(o => o.adjustedVerdict === 'Improved' || o.adjustedVerdict === 'Emerging').reduce((s, o) => s + o.workforceCrore, 0);
  const weightedExposure = adjusted.reduce((s, o) => s + o.adjustedExposure * o.workforceCrore, 0) / totalWf;

  const mostAffected = [...adjusted]
    .sort((a, b) => Math.abs(b.adjustedOutlook - b.baseOutlook) - Math.abs(a.adjustedOutlook - a.baseOutlook))
    .slice(0, 8);

  return (
    <div className="flex-1 overflow-auto p-6 bg-[#0B0E14]">
      <div className="max-w-5xl mx-auto">
        <button onClick={onBackToMap} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E2738] transition-colors border border-[#1E2738] mb-4">
          <ArrowLeft size={14} />
          Back to Map
        </button>
        <div className="flex items-center gap-2 mb-1">
          <SlidersHorizontal size={18} className="text-[#94A3B8]" />
          <h2 className="text-lg font-bold text-[#F1F5F9]">2027–28 Adoption Simulator</h2>
        </div>
        <p className="text-[11px] text-[#64748B] mb-6">Adjust adoption, automation, and reskilling scenarios to model impact on India's workforce · Forecast {year}</p>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <Slider
            label="AI Adoption Rate"
            value={adoptionRate}
            onChange={v => setSimulatorState({ ...simulatorState, adoptionRate: v })}
            description="Scales the pace of AI deployment across sectors. Higher = faster task transformation."
            color="#0891B2"
          />
          <Slider
            label="Automation Investment"
            value={automationInvestment}
            onChange={v => setSimulatorState({ ...simulatorState, automationInvestment: v })}
            description="Capital flowing into labor-substituting automation. Pressures hiring outlook downward."
            color="#BE123C"
          />
          <Slider
            label="Reskilling Investment"
            value={reskillingInvestment}
            onChange={v => setSimulatorState({ ...simulatorState, reskillingInvestment: v })}
            description="Workforce retraining and upskilling programs. Mitigates displacement, boosts outlook."
            color="#15803D"
          />
        </div>

        {/* Impact summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-3">
            <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-1">Weighted Exposure</div>
            <div className="font-mono text-xl font-bold text-[#F1F5F9] tabular-nums">{weightedExposure.toFixed(1)}<span className="text-[#64748B] text-sm">/10</span></div>
          </div>
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-3">
            <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-1">Disrupted Workforce</div>
            <div className="font-mono text-xl font-bold text-[#BE123C] tabular-nums">{formatWorkforce(disruptedWf)}</div>
          </div>
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-3">
            <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-1">Augmented Workforce</div>
            <div className="font-mono text-xl font-bold text-[#0891B2] tabular-nums">{formatWorkforce(improvedWf)}</div>
          </div>
          <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-3">
            <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-1">Disruption Ratio</div>
            <div className="font-mono text-xl font-bold text-[#F1F5F9] tabular-nums">{((disruptedWf / totalWf) * 100).toFixed(1)}%</div>
          </div>
        </div>

        {/* Most affected table */}
        <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-4">
          <h3 className="text-[12px] font-semibold text-[#F1F5F9] mb-3">Most Affected Occupations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="text-[9px] text-[#64748B] uppercase tracking-wider border-b border-[#1E2738]">
                  <th className="text-left py-2 pr-3 font-medium">Occupation</th>
                  <th className="text-right py-2 px-2 font-medium">Base Exp.</th>
                  <th className="text-right py-2 px-2 font-medium">Adj. Exp.</th>
                  <th className="text-right py-2 px-2 font-medium">Base Outlook</th>
                  <th className="text-right py-2 px-2 font-medium">Adj. Outlook</th>
                  <th className="text-right py-2 px-2 font-medium">Δ Outlook</th>
                  <th className="text-right py-2 pl-2 font-medium">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2738]">
                {mostAffected.map(o => {
                  const outlookDelta = o.adjustedOutlook - o.baseOutlook;
                  return (
                    <tr key={o.id} className="hover:bg-[#0B0E14]">
                      <td className="py-2 pr-3 text-[#F1F5F9]">{o.title}</td>
                      <td className="text-right py-2 px-2 font-mono text-[#64748B] tabular-nums">{o.baseExposure.toFixed(1)}</td>
                      <td className="text-right py-2 px-2 font-mono text-[#F1F5F9] tabular-nums" style={{ color: getExposureColor(o.adjustedExposure) }}>{o.adjustedExposure.toFixed(1)}</td>
                      <td className="text-right py-2 px-2 font-mono text-[#64748B] tabular-nums">{formatPercent(o.baseOutlook)}</td>
                      <td className="text-right py-2 px-2 font-mono tabular-nums" style={{ color: o.adjustedOutlook >= 0 ? '#4ADE80' : '#F87171' }}>{formatPercent(o.adjustedOutlook)}</td>
                      <td className="text-right py-2 px-2 font-mono tabular-nums" style={{ color: outlookDelta >= 0 ? '#4ADE80' : '#F87171' }}>{outlookDelta >= 0 ? '+' : ''}{outlookDelta}</td>
                      <td className="text-right py-2 pl-2">
                        <span className="inline-flex items-center gap-1 text-[9px] font-medium" style={{ color: getVerdictColor(o.adjustedVerdict as any) }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getVerdictColor(o.adjustedVerdict as any) }} />
                          {o.adjustedVerdict}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-start gap-2 mt-4 p-3 bg-[#111622] border border-[#1E2738] rounded-lg">
          <AlertTriangle size={14} className="text-[#CA8A04] shrink-0 mt-0.5" />
          <p className="text-[10px] text-[#64748B] leading-relaxed">
            Simulator uses simplified linear models for illustrative purposes. Real-world AI adoption is non-linear, sector-specific, and mediated by regulation, infrastructure, and labor market frictions. Not for policy decision-making.
          </p>
        </div>
      </div>
    </div>
  );
}
