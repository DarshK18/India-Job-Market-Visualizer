import type { KpiData, Year } from '../types';
import { formatWorkforce } from '../lib/format';

interface KpiStripProps {
  kpis: KpiData;
  year: Year;
}

function KpiCard({
  label,
  value,
  detail,
  dotColor,
  highlight,
}: {
  label: string;
  value: string;
  detail: string;
  dotColor?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex-1 min-w-[180px] px-3 py-2 rounded-lg border transition-colors ${
        highlight
          ? 'bg-[#111622] border-[#334155]'
          : 'bg-[#111622] border-[#1E2738]'
      }`}
    >
      <div className="flex items-center gap-1.5 mb-0.5">
        {dotColor && (
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: dotColor }}
          />
        )}
        <span className="text-[10px] text-[#64748B] font-medium uppercase tracking-wider truncate">
          {label}
        </span>
      </div>
      <div className="font-mono text-base font-bold text-[#F1F5F9] tabular-nums leading-tight">
        {value}
      </div>
      <div className="text-[10px] text-[#64748B] tabular-nums mt-0.5 truncate">
        {detail}
      </div>
    </div>
  );
}

export default function KpiStrip({ kpis, year }: KpiStripProps) {
  return (
    <div className="flex items-stretch gap-2 px-4 py-2 bg-[#0B0E14] border-b border-[#1E2738] shrink-0">
      <KpiCard
        label="Total Shown Workforce"
        value={formatWorkforce(kpis.totalWorkforce)}
        detail={`Urban ${(kpis.urbanShare * 100).toFixed(0)}% · Rural ${(kpis.ruralShare * 100).toFixed(0)}%`}
      />
      <KpiCard
        label="Emp-Weighted AI Exposure"
        value={`${kpis.weightedExposure.toFixed(1)} / 10`}
        detail={`Formal Urban: ${kpis.formalUrbanExposure.toFixed(1)} / 10 — India's dual-speed economy`}
        highlight
      />
      <KpiCard
        label="Improved & Emerging"
        value={`${kpis.improvedEmergingCount} roles`}
        detail={`${formatWorkforce(kpis.improvedEmergingWorkforce)} workforce · ${year}`}
        dotColor="#0891B2"
      />
      <KpiCard
        label="High Disruption Risk"
        value={`${kpis.disruptedCount} roles`}
        detail={`${formatWorkforce(kpis.disruptedWorkforce)} workforce · ${year}`}
        dotColor="#BE123C"
      />
    </div>
  );
}
