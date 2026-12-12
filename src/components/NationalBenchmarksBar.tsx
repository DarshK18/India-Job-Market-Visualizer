import { AlertTriangle, TrendingUp, GraduationCap, Cpu } from 'lucide-react';

interface Props {
  compact?: boolean;
}

const stats = [
  {
    icon: AlertTriangle,
    label: 'Task Shift',
    source: 'Parliamentary Panel, Dec 2026',
    value: '24% · 42% · 34%',
    sub: 'automatable · AI-augmented · human-core',
    segments: [{ pct: 24, color: '#DC2626' }, { pct: 42, color: '#0891B2' }, { pct: 34, color: '#15803D' }],
  },
  {
    icon: TrendingUp,
    label: 'IT/Digital Net Swing',
    source: 'Parliamentary Panel, Dec 2026',
    value: '~20L → ~40L',
    sub: 'displacement risk vs new AI roles (2:1 net creation if reskilled)',
  },
  {
    icon: GraduationCap,
    label: 'Reskilling Gap',
    source: 'NASSCOM Testimony',
    value: '80L – 1Cr',
    sub: 'workers require AI-era training',
  },
  {
    icon: Cpu,
    label: 'Public AI Infra',
    source: 'IndiaAI Mission',
    value: '30 / 570',
    sub: 'Govt Data & AI Labs operational (5.3%) + 38,000 GPUs',
    progress: 5.3,
  },
];

const sectors = [
  {
    name: 'Tech Services',
    base: '7.5–8M base',
    inaction: { val: 1.5, label: '-1.5M loss' },
    proactive: { val: 4.0, label: '+4.0M new jobs' },
  },
  {
    name: 'Customer Experience / CX',
    base: '2.0–2.5M base',
    inaction: { val: 1.8, label: 'drops to 1.8M' },
    proactive: { val: 3.1, label: 'grows to 3.1M' },
  },
];

const MAX_BAR = 4.0;

export default function NationalBenchmarksBar({ compact = false }: Props) {
  if (compact) {
    return (
      <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-3">
        <div className="text-[10px] uppercase tracking-wider text-[#64748B] mb-2">
          Official India AI Benchmarks (Dec 2026)
        </div>
        <div className="grid grid-cols-2 gap-2">
          {stats.map((s, i) => (
            <div key={i} className="rounded-md border border-[#1E2738] bg-[#111622] p-2">
              <div className="text-[9px] text-[#64748B]">{s.label}</div>
              <div className="text-[11px] font-mono tabular-nums font-bold text-[#F1F5F9] mt-0.5">
                {s.value}
              </div>
              <div className="text-[8px] text-[#475569] mt-0.5 leading-tight">{s.sub}</div>
              {s.segments && (
                <div className="flex h-1 rounded-full overflow-hidden mt-1">
                  {s.segments.map((seg, j) => (
                    <div key={j} style={{ width: `${seg.pct}%`, background: seg.color }} />
                  ))}
                </div>
              )}
              {s.progress !== undefined && (
                <div className="h-1 bg-[#1E2738] rounded-full overflow-hidden mt-1">
                  <div className="h-full rounded-full bg-cyan-500" style={{ width: `${s.progress}%` }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#111622] border border-[#1E2738] rounded-lg p-4 mb-4">
      {/* Title */}
      <div className="flex items-center gap-2 mb-1">
        <h3 className="text-[13px] font-bold text-[#F1F5F9]">Official India AI Benchmarks (Dec 2026)</h3>
      </div>
      <p className="text-[10px] text-[#64748B] mb-3">
        Parliamentary Standing Committee 17th Report · NITI Aayog · NASSCOM · IndiaAI Mission
      </p>

      {/* 4 stat tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="rounded-md border border-[#1E2738] bg-[#0F1520] p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Icon size={12} className="text-[#94A3B8]" />
                <span className="text-[9px] uppercase tracking-wider text-[#64748B]">{s.label}</span>
              </div>
              <div className="text-[14px] font-mono tabular-nums font-bold text-[#F1F5F9]">
                {s.value}
              </div>
              <div className="text-[9px] text-[#64748B] mt-0.5 leading-relaxed">{s.sub}</div>
              <div className="text-[8px] text-[#475569] mt-1">{s.source}</div>
              {s.segments && (
                <div className="flex h-1.5 rounded-full overflow-hidden mt-1.5">
                  {s.segments.map((seg, j) => (
                    <div key={j} style={{ width: `${seg.pct}%`, background: seg.color }} />
                  ))}
                </div>
              )}
              {s.progress !== undefined && (
                <div className="mt-1.5">
                  <div className="h-1.5 bg-[#1E2738] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-cyan-500" style={{ width: `${s.progress}%` }} />
                  </div>
                  <div className="text-[8px] text-[#475569] mt-0.5 font-mono tabular-nums">{s.progress}% operational</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* NITI Aayog sector comparison */}
      <div className="border-t border-[#1E2738] pt-3">
        <h4 className="text-[11px] font-semibold text-[#F1F5F9] mb-0.5">
          NITI Aayog: Action vs. Inaction (5-yr Horizon)
        </h4>
        <p className="text-[9px] text-[#64748B] mb-3">
          Source: NITI Aayog AI Job Creation Roadmap — sector-level job impact under two scenarios
        </p>
        <div className="space-y-3">
          {sectors.map((sector, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-medium text-[#94A3B8]">{sector.name}</span>
                <span className="text-[9px] text-[#64748B]">{sector.base}</span>
              </div>
              <div className="space-y-1">
                {/* Inaction */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-[#64748B] w-16 shrink-0">Inaction</span>
                  <div className="flex-1 h-3 bg-[#1E2738] rounded-sm overflow-hidden">
                    <div
                      className="h-full rounded-sm bg-rose-500/60"
                      style={{ width: `${(sector.inaction.val / MAX_BAR) * 100}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono tabular-nums text-rose-400 w-28 shrink-0 text-right">
                    {sector.inaction.label}
                  </span>
                </div>
                {/* Proactive */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-[#64748B] w-16 shrink-0">Proactive</span>
                  <div className="flex-1 h-3 bg-[#1E2738] rounded-sm overflow-hidden">
                    <div
                      className="h-full rounded-sm bg-emerald-500/60"
                      style={{ width: `${(sector.proactive.val / MAX_BAR) * 100}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono tabular-nums text-emerald-400 w-28 shrink-0 text-right">
                    {sector.proactive.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Unincorporated Non-Agri Services */}
        <div className="mt-3 rounded-md border border-[#1E2738] bg-[#0F1520] p-2.5">
          <div className="text-[10px] font-medium text-[#94A3B8] mb-1">
            Unincorporated Non-Agri Services (MoSPI QBUSE, Nov 2026)
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] font-mono tabular-nums">
            <span className="text-[#F1F5F9]">15.03 Cr workers</span>
            <span className="text-[#64748B]">·</span>
            <span className="text-[#F1F5F9]">9.47 Cr establishments</span>
            <span className="text-[#64748B]">·</span>
            <span className="text-emerald-400">+18.8% YoY</span>
            <span className="text-[#64748B]">·</span>
            <span className="text-[#F1F5F9]">80% cashless/UPI</span>
          </div>
          <p className="text-[9px] text-[#64748B] mt-1">
            India's informal service economy acts as an employment absorber.
          </p>
        </div>
      </div>
    </div>
  );
}
