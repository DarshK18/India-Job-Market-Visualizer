import { BookOpen, Database, Scale, TrendingUp, AlertTriangle, ArrowLeft } from 'lucide-react';

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <div className="text-[#64748B]">{icon}</div>
        <h3 className="text-[13px] font-semibold text-[#F1F5F9]">{title}</h3>
      </div>
      <div className="pl-6 border-l border-[#1E2738] space-y-2">{children}</div>
    </div>
  );
}

function SourceItem({ name, desc }: { name: string; desc: string }) {
  return (
    <div className="bg-[#0B0E14] border border-[#1E2738] rounded-md p-2.5">
      <div className="text-[11px] font-semibold text-[#F1F5F9]">{name}</div>
      <div className="text-[10px] text-[#64748B] mt-0.5 leading-relaxed">{desc}</div>
    </div>
  );
}

function ScoreBand({ range, label, color, desc }: { range: string; label: string; color: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex items-center gap-1.5 shrink-0 w-28">
        <span className="w-3 h-3 rounded-sm border border-[#1E2738]" style={{ backgroundColor: color }} />
        <span className="font-mono text-[10px] text-[#F1F5F9] tabular-nums">{range}</span>
      </div>
      <div className="min-w-0">
        <span className="text-[11px] font-medium text-[#F1F5F9]">{label}</span>
        <span className="text-[10px] text-[#64748B] ml-1.5">{desc}</span>
      </div>
    </div>
  );
}

export default function MethodologyView({ onBackToMap }: { onBackToMap: () => void }) {
  return (
    <div className="flex-1 overflow-auto p-6 bg-[#0B0E14]">
      <div className="max-w-3xl mx-auto">
        <button onClick={onBackToMap} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E2738] transition-colors border border-[#1E2738] mb-4">
          <ArrowLeft size={14} />
          Back to Map
        </button>
        <div className="flex items-center gap-2 mb-1">
          <BookOpen size={20} className="text-[#94A3B8]" />
          <h2 className="text-lg font-bold text-[#F1F5F9]">Methodology & Data Provenance</h2>
        </div>
        <p className="text-[11px] text-[#64748B] mb-6">How India Jobs AI Exposure scores are derived, classified, and benchmarked against government and industry data.</p>

        <Section title="Data Sources" icon={<Database size={14} />}>
          <SourceItem name="MoSPI PLFS 2025 & October 2026" desc="Periodic Labour Force Survey — official workforce estimates by occupation, sector, urban/rural split, and formality status. The foundational dataset for workforce counts." />
          <SourceItem name="NCO-2015 (National Classification of Occupations)" desc="9 major divisions, 40 sub-major groups, 130+ minor groups, 3,000+ unit groups. India's active job-code taxonomy only — all population, employment, and AI estimates use 2025–Dec 2026 data." />
          <SourceItem name="NITI Aayog" desc="Strategy documents on AI, future of work, and skill development. Provides policy context and forward-looking projections." />
          <SourceItem name="NASSCOM" desc="IT-BPM sector employment data, GCC (Global Capability Centre) growth trends, and AI adoption surveys across Indian tech industry." />
          <SourceItem name="Naukri JobSpeak" desc="Monthly hiring demand indices by sector, role, and city. Used for hiring outlook trajectory calibration." />
          <SourceItem name="Parliamentary Standing Committee (17th Report, Dec 2026)" desc="Official parliamentary report on AI & Jobs — task shift estimates (24% automatable, 42% augmented, 34% human-core), IT/digital displacement vs creation swing (~20L at risk vs ~40L new), and national reskilling gap (80L–1Cr)." />
          <SourceItem name="UNFPA Nov 2026" desc="Total population estimate: 147.7 Cr. Census 2027 reference date: March 2027. Used for demographic funnel calibration." />
          <SourceItem name="MoSPI QBUSE Nov 2026" desc="Unincorporated Non-Agriculture Sector Survey: 15.03 Cr workers across 9.47 Cr establishments, +18.8% YoY growth, 80% cashless/UPI transactions. Highlights informal service economy as employment absorber." />
          <SourceItem name="IndiaAI Mission" desc="Public AI infrastructure progress: 30/570 Government Data & AI Labs operational (5.3%), 38,000 GPUs procured under IndiaAI compute initiative." />
          <SourceItem name="NITI Aayog AI Job Creation Roadmap" desc="Sector-level 5-year job impact scenarios: Tech Services (Inaction -1.5M vs Proactive +4.0M), CX (Inaction 1.8M vs AI-Augmented 3.1M). Source for action vs. inaction comparison." />
        </Section>

        <Section title="AI Exposure Scoring Rubric (0–10)" icon={<Scale size={14} />}>
          <p className="text-[11px] text-[#94A3B8] leading-relaxed mb-3">
            Each occupation receives a composite score (0–10) based on the weighted automation risk of its constituent tasks, adjusted for India-specific factors (digital infrastructure penetration, English language dependency, formalization rate, and regulatory environment).
          </p>
          <div className="space-y-2">
            <ScoreBand range="0–2" label="Physically Insulated" color="#14532D" desc="Minimal digital task content. Physical dexterity, unstructured environments, or contextual judgment dominate." />
            <ScoreBand range="3–4" label="Low Exposure" color="#0F766E" desc="Limited automatable tasks. AI augments peripheral workflows but core functions remain human-executed." />
            <ScoreBand range="5–6" label="Mixed / Transition" color="#A16207" desc="Significant task transformation underway. Hybrid human-AI workflows; net employment impact uncertain." />
            <ScoreBand range="7–8" label="High Digital Transformation" color="#C2410C" desc="Core tasks are automatable. AI substitutes significant labor; role redefinition or contraction likely." />
            <ScoreBand range="9–10" label="Extreme AI Exposure" color="#B91C1C" desc="Near-complete task substitution possible. Structural displacement or radical role transformation." />
          </div>
        </Section>

        <Section title="Verdict Classification" icon={<TrendingUp size={14} />}>
          <div className="space-y-2">
            <ScoreBand range="Improved" label="Augmented by AI" color="#0891B2" desc="AI tools boost productivity and expand role demand. Net hiring outlook positive." />
            <ScoreBand range="Emerging" label="AI-Native New Role" color="#4F46E5" desc="Role created by the AI transformation itself. Demand grows rapidly from a small base." />
            <ScoreBand range="Disrupted" label="Not Improved" color="#BE123C" desc="AI substitutes core tasks. Net hiring outlook negative; structural headcount reduction." />
            <ScoreBand range="Insulated" label="Physically Protected" color="#15803D" desc="Physical, contextual, or regulatory barriers limit AI substitution. Employment stable." />
          </div>
        </Section>

        <Section title="Hiring Outlook Methodology" icon={<TrendingUp size={14} />}>
          <p className="text-[11px] text-[#94A3B8] leading-relaxed">
            Hiring outlook percentages represent the projected net change in occupational employment demand from the 2026 baseline, expressed as a range from −15% (severe contraction) to +45% (rapid expansion). Projections synthesize:
          </p>
          <ul className="space-y-1 text-[11px] text-[#94A3B8]">
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />Naukri JobSpeak hiring trajectory (trailing 12-month momentum)</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />NASSCOM sector growth forecasts and GCC expansion plans</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />AI exposure score (higher exposure → greater outlook adjustment)</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />Government capex signals (PLI schemes, infrastructure push, semiconductor mission)</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />Demographic and urbanization trends (rural-to-urban migration, formalization)</li>
          </ul>
        </Section>

        <Section title="Limitations & Caveats" icon={<AlertTriangle size={14} />}>
          <ul className="space-y-1.5 text-[11px] text-[#94A3B8] leading-relaxed">
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />AI Exposure measures <span className="text-[#F1F5F9] font-medium">task transformation</span>, not automatic job disappearance. Many high-exposure roles will be augmented rather than eliminated.</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />India's informal economy (90%+ of workforce) is under-measured in digital adoption metrics; exposure scores for informal roles may be conservatively low.</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />Forecasts assume current policy and technology trajectories. Regulatory interventions (AI Act, data protection) could materially alter outcomes.</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />The dataset covers 160 granular NCO-2015 occupations across all 9 divisions, calibrated to India's 64.33 Crore workforce (MoSPI PLFS 2025–Oct 2026).</li>
            <li className="flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-[#475569] mt-1.5 shrink-0" />Median pay figures blend formal and informal earnings; actual compensation varies widely by city tier, employer type, and experience.</li>
          </ul>
        </Section>

        <div className="mt-8 p-4 bg-[#111622] border border-[#1E2738] rounded-lg">
          <p className="text-[10px] text-[#64748B] leading-relaxed">
            <span className="text-[#94A3B8] font-medium">Citation:</span> India Jobs AI Exposure Visualizer, 2027–2028 Forecast. Data compiled from MoSPI PLFS Oct 2026, PIB Usual Status, NITI Aayog, NASSCOM, and Naukri JobSpeak. NCO-2015 used as coding standard only. This is an analytical tool for exploration and education, not an official government forecast.
          </p>
        </div>
      </div>
    </div>
  );
}
