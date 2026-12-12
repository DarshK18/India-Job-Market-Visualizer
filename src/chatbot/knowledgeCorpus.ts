import { INDIA_OCCUPATIONS } from '../data/indiaOccupations';
import type { Occupation } from '../types';

export interface KnowledgeDoc {
  id: string;
  type: 'occupation' | 'policy';
  title: string;
  ncoCode?: string;
  year: string;
  sourceLabel: string;
  content: string;
  keywords: string[];
}

function buildOccupationDoc(occ: Occupation): KnowledgeDoc {
  const workforceLakhs = Math.round(occ.workforceCrore * 1000) / 10;
  const hubs = occ.topIndianHubs?.length ? occ.topIndianHubs.join(', ') : 'Pan-India';
  const pivots = occ.pivotSkills2027?.length ? occ.pivotSkills2027.join(', ') : 'AI literacy & digital workflows';
  const drivers = occ.keyDrivers?.length ? occ.keyDrivers.join('; ') : occ.tldr;
  const friction = occ.frictionOrBottleneck ?? 'Infrastructure, regional adoption pace, and wage-cost economics.';
  const taskSplitStr = occ.taskSplit
    ? `Automated ${occ.taskSplit.automatedPct}%, AI-Augmented ${occ.taskSplit.augmentedPct}%, Human-Core ${occ.taskSplit.humanCorePct}%`
    : 'Mixed task split';

  const content = [
    `Role: ${occ.title} (NCO-2015: ${occ.ncoCode}) | Division: ${occ.divisionName}`,
    `workforceLakhs: ${workforceLakhs} Lakhs (${occ.workforceCrore.toFixed(2)} Cr) | Urban Share: ${Math.round(occ.urbanShare * 100)}% | Formality: ${occ.formality} | Education: ${occ.education}`,
    `medianPayLpa: ₹${occ.medianPayLpa} LPA${occ.aiWagePremiumPct !== undefined ? ` | AI Wage Premium: ${occ.aiWagePremiumPct >= 0 ? '+' : ''}${occ.aiWagePremiumPct}%` : ''}`,
    `exposure2027: ${occ.aiExposure2027.toFixed(1)}/10 | exposure2028: ${occ.aiExposure2028.toFixed(1)}/10`,
    `outlook2027Pct: ${occ.hiringOutlook2027 >= 0 ? '+' : ''}${occ.hiringOutlook2027}% | outlook2028Pct: ${occ.hiringOutlook2028 >= 0 ? '+' : ''}${occ.hiringOutlook2028}%`,
    `aiVerdict: ${occ.verdict2027} (2027) / ${occ.verdict2028} (2028) | isImprovedByAI: ${occ.isImprovedByAI ? 'Yes' : 'No'}`,
    `taskSplit: ${taskSplitStr}`,
    `whyImprovedOrNot: ${occ.tldr} Drivers: ${drivers}. India Context / Friction: ${friction}`,
    `topIndianHubs: ${hubs}`,
    `pivotSkills2027: ${pivots}`,
  ].join('\n');

  const rawKeywords = [
    occ.title,
    occ.ncoCode,
    occ.divisionName,
    occ.verdict2027,
    occ.formality,
    occ.education,
    ...(occ.topIndianHubs ?? []),
    ...(occ.pivotSkills2027 ?? []),
    ...(occ.sourceTags ?? []),
  ];

  const keywords = Array.from(
    new Set(
      rawKeywords
        .flatMap((k) => k.toLowerCase().split(/[^a-z0-9+]+/g))
        .filter((w) => w.length >= 2),
    ),
  );

  return {
    id: `OCC-${occ.id}`,
    type: 'occupation',
    title: occ.title,
    ncoCode: occ.ncoCode,
    year: '2027–2028',
    sourceLabel: occ.sourceTags?.join(', ') || 'NCO-2015 / MoSPI PLFS 2026',
    content,
    keywords,
  };
}

export const OCCUPATION_DOCS: KnowledgeDoc[] = INDIA_OCCUPATIONS.map(buildOccupationDoc);

export const POLICY_DOCS: KnowledgeDoc[] = [
  {
    id: 'DOC-PLFS-26',
    type: 'policy',
    title: 'MoSPI Periodic Labour Force Survey (PLFS 2025 & Oct 2026)',
    year: '2025–2026',
    sourceLabel: '[DOC-PLFS-26] MoSPI PLFS',
    content:
      'MoSPI PLFS (2025 & Oct 2026) macro baseline: India total employed workforce is 64.33 Crore (6,433 Lakhs). Labour Force Participation Rate (LFPR) is 55.7%, Worker Population Ratio (WPR) is 53.0%, and overall Unemployment Rate (UR) is 4.9% (Rural UR: 4.2%, Urban UR: 6.7%). All 180+ occupation workforce counts in this visualizer are normalized to this 64.33 Cr national total.',
    keywords: ['plfs', 'mospi', '64.33', 'workforce', 'lfpr', '55.7', 'wpr', '53.0', 'unemployment', '4.9', 'rural', '4.2', 'urban', '6.7', 'employed', 'macro'],
  },
  {
    id: 'DOC-UNFPA-26',
    type: 'policy',
    title: 'UNFPA India Population & Census 2027 Reference',
    year: 'Nov 2026',
    sourceLabel: '[DOC-UNFPA-26] UNFPA',
    content:
      'UNFPA (Nov 2026) estimates India total population at 147.7 Crore. Census 2027 reference date is March 2027. The 64.33 Crore active workforce sits within this 147.7 Crore population base, highlighting India’s demographic dividend and youth entry into digital and informal labour markets.',
    keywords: ['unfpa', '147.7', 'population', 'census', '2027', 'march', 'demographic', 'india'],
  },
  {
    id: 'DOC-QBUSE-26',
    type: 'policy',
    title: 'MoSPI QBUSE Unincorporated Non-Agricultural Sector (Nov 2026)',
    year: 'Nov 2026',
    sourceLabel: '[DOC-QBUSE-26] MoSPI QBUSE',
    content:
      'MoSPI Quarterly Bulletin of Unincorporated Sector Enterprises (QBUSE, Nov 2026) records 15.03 Crore unincorporated non-agricultural workers across 9.47 Crore enterprises/units (+18.8% YoY growth, with 80% cashless/UPI digital transactions). Captures kirana stores, micro-manufacturing, trades, street retail, and informal services.',
    keywords: ['qbuse', 'mospi', '15.03', '9.47', 'unincorporated', 'informal', 'non-agri', '18.8', 'cashless', 'upi', 'msme', 'kirana'],
  },
  {
    id: 'DOC-PARL-26',
    type: 'policy',
    title: '17th Parliamentary Standing Committee Report on AI & Jobs (Dec 2026)',
    year: 'Dec 2026',
    sourceLabel: '[DOC-PARL-26] Parliamentary AI Report',
    content:
      'The 17th Parliamentary Standing Committee Report on AI & Jobs (Dec 2026) finds that 24% of Indian job tasks are automatable and 42% are AI-augmented. It projects ~20 Lakh jobs at direct risk versus ~40 Lakh new AI-enabled roles created, identifies an 80 Lakh to 1 Crore national reskilling gap, and notes 30 out of 570 planned IndiaAI Data & AI Labs are currently live.',
    keywords: ['parliament', 'parliamentary', 'standing', 'committee', '17th', '24%', '42%', '20l', '40l', 'reskilling', '80l', '1cr', 'ai labs', '30', '570', 'policy'],
  },
  {
    id: 'DOC-NITI-26',
    type: 'policy',
    title: 'NITI Aayog AI Job Creation Roadmap',
    year: '2026',
    sourceLabel: '[DOC-NITI-26] NITI Aayog',
    content:
      'NITI Aayog AI Job Creation Roadmap contrasts action vs. inaction trajectories for Tech Services and Customer Experience (CX/BPO). Proactive reskilling and productized AI adoption preserve net job growth, whereas inaction accelerates entry-level displacement. 70% of new Global Capability Centres (GCCs) in India are focused on AI/ML engineering and R&D.',
    keywords: ['niti', 'aayog', 'roadmap', 'tech services', 'cx', 'bpo', 'gcc', '70%', 'ai/ml', 'action', 'inaction', 'reskilling'],
  },
  {
    id: 'DOC-PIB-26',
    type: 'policy',
    title: 'PIB AI@Work & NASSCOM / Naukri 2026 Hiring Signals',
    year: '2026',
    sourceLabel: '[DOC-PIB-26] PIB AI@Work / NASSCOM / Naukri',
    content:
      'PIB AI@Work & NASSCOM/Naukri 2026 data: IndiaAI Mission has scaled compute to 38,000 GPUs. 87% of Indian enterprises report active AI adoption. AI-skilled professionals command a 28% wage premium. IT sector revenue grew +6.1% while headcount grew +2.3%, reflecting productivity-led decoupling and rising demand for AI-fluent engineers.',
    keywords: ['pib', 'nasscom', 'naukri', '38000', 'gpu', '87%', 'enterprise', '28%', 'wage', 'premium', '6.1%', '2.3%', 'it', 'headcount'],
  },
  {
    id: 'DOC-FICCI-26',
    type: 'policy',
    title: 'FICCI-EY Media & Entertainment Report 2026',
    year: '2026',
    sourceLabel: '[DOC-FICCI-26] FICCI-EY M&E 2026',
    content:
      'FICCI-EY M&E Report 2026: India Media & Entertainment is a ₹2.78 Trillion sector producing 1,900+ films per year across Bollywood, Tollywood, Mollywood, Marathiwood, and regional industries, with a 65% regional-language share. Live events grew +44%, while AI dubbing and localization tools have cut multi-language dubbing costs by 10x.',
    keywords: ['ficci', 'ey', '2.78t', '1900', 'films', '65%', 'regional', 'live', 'events', '44%', 'dubbing', '10x', 'bollywood', 'cinema', 'entertainment'],
  },
  {
    id: 'DOC-NCO-15',
    type: 'policy',
    title: 'NCO-2015 Taxonomy & Digital AI Exposure Score Caveat',
    year: '2015 / 2026',
    sourceLabel: '[DOC-NCO-15] NCO-2015 Methodology',
    content:
      'All occupations are structured on India’s National Classification of Occupations (NCO-2015) across 10 sectoral divisions. Caveat: Digital AI Exposure (0–10) measures task-level transformation, NOT guaranteed job loss. High-scoring roles (e.g. senior software architects ~9/10) are often reshaped with higher productivity and GCC demand, while India’s wage-vs-robotics economics insulate many physical trades.',
    keywords: ['nco', 'nco-2015', 'taxonomy', 'exposure', 'caveat', 'methodology', 'score', 'reshaped', 'displaced', 'robotics', 'wage'],
  },
];

export const KNOWLEDGE_CORPUS: KnowledgeDoc[] = [...OCCUPATION_DOCS, ...POLICY_DOCS];
