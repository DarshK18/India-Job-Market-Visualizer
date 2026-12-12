import type { Occupation, Year } from '../types';
import { formatWorkforce, formatPay, formatPercent } from './format';

export function generatePromptMd(occupations: Occupation[], year: Year): string {
  const lines: string[] = [];
  lines.push('# INDIA JOBS // AI EXPOSURE 2027–2028');
  lines.push('');
  lines.push('## Dataset: Indian Occupation AI Exposure Analysis');
  lines.push('');
  const totalWf = occupations.reduce((s, o) => s + o.workforceCrore, 0);
  lines.push(`**Total Shown Workforce**: ${formatWorkforce(totalWf)}`);
  lines.push(`**Forecast Year**: ${year}`);
  lines.push(`**Occupations**: ${occupations.length} (scaffolding subset of full 48-occupation dataset)`);
  lines.push('**Data Sources**: MoSPI PLFS 2025 & Oct 2026 · NCO-2015 (coding standard) · NITI Aayog · NASSCOM · Naukri JobSpeak');
  lines.push('');
  lines.push('## Official India AI Benchmarks (Dec 2026)');
  lines.push('');
  lines.push('- **Parliamentary Standing Committee (17th Report on AI & Jobs, Dec 2026):** 24% of Indian work tasks automatable, 42% AI-augmented, 34% human-core');
  lines.push('- **IT/Digital Net Swing:** ~20 Lakh jobs at displacement risk vs ~40 Lakh new AI roles expected (2:1 net creation if reskilled)');
  lines.push('- **National Reskilling Gap (NASSCOM Testimony):** 80 Lakh – 1 Crore workers require AI-era training');
  lines.push('- **Public AI Infrastructure:** 30/570 Government Data & AI Labs operational (5.3%) + 38,000 GPUs under IndiaAI Mission');
  lines.push('- **NITI Aayog AI Job Creation Roadmap:**');
  lines.push('  - Tech Services (7.5–8M base): Inaction -1.5M loss vs Proactive Reskilling +4.0M new jobs over 5 yrs');
  lines.push('  - Customer Experience (2.0–2.5M base): Inaction drops to 1.8M vs AI-Augmented CX grows to 3.1M');
  lines.push('- **UNFPA Nov 2026:** Total Population 147.7 Cr (Census 2027 reference date: Mar 2027)');
  lines.push('- **MoSPI QBUSE Nov 2026:** 15.03 Cr unincorporated non-agri workers across 9.47 Cr establishments (+18.8% YoY, 80% cashless/UPI)');
  lines.push('- **PLFS Oct 2026 CWS:** LFPR 55.7%, WPR 53.0%, UR 4.9% (Rural 4.2%, Urban 6.7%)');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Scoring Rubric');
  lines.push('');
  lines.push('### AI Exposure Score (0–10)');
  lines.push('- **0–2**: Physically Insulated — minimal digital task content');
  lines.push('- **3–4**: Low Exposure — limited automatable tasks');
  lines.push('- **5–6**: Mixed / Transition — significant task transformation');
  lines.push('- **7–8**: High Digital Transformation — core tasks automatable');
  lines.push('- **9–10**: Extreme AI Exposure — near-complete task substitution');
  lines.push('');
  lines.push('### Verdict Classification');
  lines.push('- **Improved**: AI augments productivity and expands role demand');
  lines.push('- **Emerging**: AI-native role created by the transformation');
  lines.push('- **Disrupted**: AI substitutes core tasks, reducing headcount');
  lines.push('- **Insulated**: Physical/contextual barriers limit AI substitution');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Occupations');
  lines.push('');

  for (const o of occupations) {
    lines.push(`### ${o.title}`);
    lines.push(`- **NCO Code**: ${o.ncoCode}`);
    lines.push(`- **Division**: ${o.divisionName}`);
    lines.push(`- **Sector**: ${o.sector}`);
    lines.push(`- **Workforce**: ${formatWorkforce(o.workforceCrore)}`);
    lines.push(`- **Median Pay**: ${formatPay(o.medianPayLpa)}`);
    lines.push(`- **Urban/Rural**: ${(o.urbanShare * 100).toFixed(0)}% / ${(o.ruralShare * 100).toFixed(0)}%`);
    lines.push(`- **Formality**: ${o.formality}`);
    lines.push(`- **Education**: ${o.education}`);
    lines.push(`- **AI Exposure 2027**: ${o.aiExposure2027.toFixed(1)}/10`);
    lines.push(`- **AI Exposure 2028**: ${o.aiExposure2028.toFixed(1)}/10`);
    lines.push(`- **Hiring Outlook 2027**: ${formatPercent(o.hiringOutlook2027)}`);
    lines.push(`- **Hiring Outlook 2028**: ${formatPercent(o.hiringOutlook2028)}`);
    lines.push(`- **Verdict 2027**: ${o.verdict2027}`);
    lines.push(`- **Verdict 2028**: ${o.verdict2028}`);
    lines.push(`- **TL;DR**: ${o.tldr}`);
    if (o.taskBreakdown && o.taskBreakdown.length > 0) {
      lines.push('- **Task Breakdown**:');
      for (const t of o.taskBreakdown) {
        lines.push(`  - ${t.task}: ${t.automationRisk.toFixed(1)}/10`);
      }
    }
    if (o.keyDrivers && o.keyDrivers.length > 0) {
      lines.push('- **Key Drivers**:');
      for (const d of o.keyDrivers) {
        lines.push(`  - ${d}`);
      }
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('');
  lines.push('## Prompt for LLM Analysis');
  lines.push('');
  lines.push('You are an AI labor market analyst specializing in India. Using the dataset above, analyze India\'s AI employment transformation for 2027–2028. Address:');
  lines.push('1. Which sectors face the highest displacement risk, and what is the workforce impact in crores?');
  lines.push('2. Where are the greatest augmentation and emerging-role opportunities?');
  lines.push('3. How does India\'s rural employment cushion (69% rural) affect aggregate AI exposure compared to formal urban white-collar exposure?');
  lines.push('4. What policy interventions (reskilling, formalization, AI adoption) could mitigate disruption?');
  lines.push('5. Compare 2027 vs 2028 trajectories — which roles accelerate and which stabilize?');
  lines.push('');
  lines.push('Format your response with clear sections, data-backed claims referencing specific occupations and NCO codes, and actionable recommendations for NITI Aayog and MeitY.');
  lines.push('');

  return lines.join('\n');
}

export function exportPromptMd(occupations: Occupation[], year: Year): void {
  const md = generatePromptMd(occupations, year);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `india-jobs-ai-exposure-${year}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
