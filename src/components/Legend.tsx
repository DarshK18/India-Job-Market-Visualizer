import type { ActiveLayer } from '../types';
import {
  exposureStopsExport,
  outlookStopsExport,
  payStopsExport,
  verdictLegendItems,
  formalityLegendItems,
} from '../lib/colors';

function GradientLegend({
  stops,
  minLabel,
  maxLabel,
}: {
  stops: { stop: number; color: string }[];
  minLabel: string;
  maxLabel: string;
}) {
  const gradient = stops
    .map(s => `${s.color} ${((s.stop - stops[0].stop) / (stops[stops.length - 1].stop - stops[0].stop)) * 100}%`)
    .join(', ');

  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] text-[#64748B] tabular-nums whitespace-nowrap">{minLabel}</span>
      <div
        className="h-2.5 rounded-sm"
        style={{
          background: `linear-gradient(90deg, ${gradient})`,
          width: '260px',
        }}
      />
      <span className="font-mono text-[10px] text-[#64748B] tabular-nums whitespace-nowrap">{maxLabel}</span>
    </div>
  );
}

function SwatchLegend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="flex items-center gap-4">
      {items.map(item => (
        <div key={item.label} className="flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded-sm border border-[#1E2738]"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-[10px] text-[#94A3B8]">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Legend({ activeLayer }: { activeLayer: ActiveLayer }) {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-[#0B0E14] border-t border-[#1E2738] shrink-0 gap-4">
      <div className="flex items-center min-w-0 overflow-x-auto">
        {activeLayer === 'exposure' && (
          <GradientLegend stops={exposureStopsExport} minLabel="0 — Insulated" maxLabel="10 — Extreme" />
        )}
        {activeLayer === 'verdict' && <SwatchLegend items={verdictLegendItems} />}
        {activeLayer === 'outlook' && (
          <GradientLegend stops={outlookStopsExport} minLabel="−15% Contraction" maxLabel="+45% Expansion" />
        )}
        {activeLayer === 'pay' && (
          <GradientLegend stops={payStopsExport} minLabel="₹1.8 LPA" maxLabel="₹38+ LPA" />
        )}
        {activeLayer === 'education' && <SwatchLegend items={formalityLegendItems} />}
      </div>
      <p className="text-[10px] text-[#475569] italic whitespace-nowrap shrink-0 hidden md:block">
        AI Exposure measures task transformation—not automatic job disappearance. Click any occupation to inspect why AI improves or disrupts it.
      </p>
    </div>
  );
}
