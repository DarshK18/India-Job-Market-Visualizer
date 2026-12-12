import { useState } from 'react';
import { ChevronDown, ChevronUp, Users } from 'lucide-react';

interface Props {
  open: boolean;
  onToggle: () => void;
  onFocusTreemap: () => void;
}

const steps = [
  {
    value: '147.7 Cr',
    label: 'Total Population',
    source: 'UNFPA Nov 2026 estimate; Census 2027 reference date: Mar 2027',
    color: '#1E2738',
    width: '100%',
  },
  {
    value: '~110.5 Cr',
    label: 'Working-Age (15+ yrs)',
    source: 'MoSPI Population Projections 2026 — excludes ~37 Cr below 15 yrs',
    color: '#334155',
    width: '75%',
  },
  {
    value: '~66.5 Cr',
    label: 'Active Labour Force',
    source: 'PLFS Oct 2026 CWS: LFPR 55.7% · WPR 53.0% · UR 4.9% (Rural 4.2% · Urban 6.7%)',
    color: '#475569',
    width: '45%',
  },
  {
    value: '64.33 Cr',
    label: 'Employed Workforce Mapped Below',
    source: 'PIB Usual Status: 31.2 Cr e-Shram unorganised · 15.03 Cr QBUSE MSMEs · ~15 Cr regular salaried/EPFO',
    color: '#0891B2',
    width: '44%',
    isFinal: true,
  },
];

export default function DemographicFunnel({ open, onToggle, onFocusTreemap }: Props) {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <div className="border-b border-[#1E2738] bg-[#0B0E14] shrink-0">
      {/* Toggle row */}
      <div className="flex items-center justify-between px-4 py-1.5">
        <button
          onClick={onToggle}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-medium text-[#94A3B8] hover:text-[#F1F5F9] bg-[#111622] border border-[#1E2738] hover:bg-[#1E2738] transition-colors"
        >
          <Users size={12} />
          147.7 Cr Funnel
          {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>
        {!open && (
          <span className="text-[9px] text-[#475569]">
            147.7 Cr Pop → 110.5 Cr Working-Age → 66.5 Cr Labour Force →{' '}
            <span className="text-cyan-400/70">64.33 Cr Mapped Below</span> · PLFS Oct 2026
          </span>
        )}
      </div>

      {/* Expanded funnel */}
      {open && (
        <div className="px-4 pb-2.5">
          <div className="flex flex-col gap-1">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                {/* Width bar */}
                <div className="flex-1 flex justify-start">
                  <button
                    onMouseEnter={() => setHoveredStep(i)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onClick={step.isFinal ? onFocusTreemap : undefined}
                    className={`rounded-md px-3 py-1.5 text-left transition-all ${
                      step.isFinal
                        ? 'cursor-pointer hover:ring-1 hover:ring-cyan-500/50 hover:brightness-125'
                        : 'cursor-default'
                    }`}
                    style={{
                      background: step.color + '50',
                      border: `1px solid ${step.color}aa`,
                      width: step.width,
                      minWidth: 'fit-content',
                    }}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-[12px] font-mono font-bold tabular-nums text-[#F1F5F9]">
                        {step.value}
                      </span>
                      <span className="text-[9px] text-[#94A3B8]">{step.label}</span>
                      {step.isFinal && (
                        <span className="text-[8px] text-cyan-400 font-medium ml-auto">↓ Mapped Below</span>
                      )}
                    </div>
                  </button>
                </div>
                {/* Arrow between steps */}
                {i < steps.length - 1 && (
                  <span className="text-[#475569] text-[10px] shrink-0">→</span>
                )}
              </div>
            ))}
          </div>

          {/* Source tooltip */}
          {hoveredStep !== null && (
            <div className="mt-1.5 text-[9px] text-[#64748B] px-2.5 py-1.5 rounded bg-[#111622] border border-[#1E2738] leading-relaxed">
              <span className="text-[#94A3B8] font-medium">Source: </span>
              {steps[hoveredStep].source}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
