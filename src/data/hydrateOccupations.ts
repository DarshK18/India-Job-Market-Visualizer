import type {
  IndiaOccupation,
  NcoDivision,
  EmploymentType,
  EducationTier,
  AiVerdict,
  TaskSplit,
} from '../types/occupation';

// ═══════════════════════════════════════════════════════════════
//  COMPACT TUPLE TYPE — 16 fields per role, minimal bundle footprint
// ═══════════════════════════════════════════════════════════════

export type CompactRole = [
  string,                    // 0  ncoCode
  string,                    // 1  title
  number,                    // 2  divisionIndex (0..8)
  number,                    // 3  workforceLakhs
  number,                    // 4  medianPayLpa
  number,                    // 5  exp27
  number,                    // 6  exp28
  number,                    // 7  out27 (%)
  number,                    // 8  out28 (%)
  'I' | 'E' | 'D' | 'P',    // 9  verdictCode
  'R' | 'S' | 'C' | 'G',    // 10 empCode
  number,                    // 11 urbanPct (0..100)
  number,                    // 12 eduCode (0..3)
  string,                    // 13 hubsCsv
  string,                    // 14 headline
  string,                    // 15 friction
];

// ═══════════════════════════════════════════════════════════════
//  LOOKUP TABLES
// ═══════════════════════════════════════════════════════════════

const DIVISIONS: NcoDivision[] = [
  'IT, Software & AI/GCCs',
  'BPO, KPO & Clerical Support',
  'Finance, Legal & Business Services',
  'Manufacturing, Semicon & Energy',
  'Healthcare, Pharma & Care',
  'Agriculture & Allied Sectors',
  'Construction, Trades & Logistics',
  'Retail, Hospitality & Gig Economy',
  'Education, Media & Public Services',
  'Cinema, Music, Arts & Sports',
];

const VERDICT_MAP: Record<string, AiVerdict> = {
  I: 'Improved / Augmented',
  E: 'Emerging / AI-Native',
  D: 'Not Improved / Disrupted',
  P: 'Physically Insulated',
};

const EMP_MAP: Record<string, EmploymentType> = {
  R: 'Regular Salaried',
  S: 'Self-Employed',
  C: 'Casual / Informal',
  G: 'Gig / Contract',
};

const EDU_MAP: EducationTier[] = [
  'Below Secondary',
  'ITI / Vocational',
  'Undergraduate',
  'STEM / Professional PG',
];

const PIVOT_SKILLS: Record<number, string[]> = {
  0: ['LLM prompt engineering', 'Agentic workflow design', 'Vector DB & RAG optimization'],
  1: ['Conversational AI supervision', 'Multi-channel CX analytics', 'Process automation design'],
  2: ['AI-augmented audit tools', 'RegTech compliance automation', 'Quantitative ML modeling'],
  3: ['Cobots & robotics programming', 'Predictive maintenance AI', 'Digital twin simulation'],
  4: ['AI diagnostic interpretation', 'Telemedicine platform ops', 'Clinical data science'],
  5: ['Precision agri-tech', 'Drone-based crop monitoring', 'Agri-supply chain digitization'],
  6: ['BIM & AI-assisted design', 'Drone surveying', 'Green construction tech'],
  7: ['Omnichannel commerce AI', 'Hyperlocal logistics optimization', 'Conversational commerce'],
  8: ['AI-personalized learning design', 'EdTech content creation', 'Data-driven pedagogy'],
  9: ['AI-assisted pre-visualization', 'Neural dubbing & lip-sync production', 'Generative content & VFX workflows'],
};

// ═══════════════════════════════════════════════════════════════
//  DERIVATION FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function slugify(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function deriveTaskSplit(exp28: number, verdictCode: string): TaskSplit {
  const exp = Math.max(0, Math.min(10, exp28));
  let automatedPct: number;
  let augmentedPct: number;

  switch (verdictCode) {
    case 'I':
      automatedPct = Math.round(exp * 2);
      augmentedPct = Math.round(35 + exp * 2);
      break;
    case 'E':
      automatedPct = Math.round(exp * 1.5);
      augmentedPct = Math.round(50 + exp * 2);
      break;
    case 'D':
      automatedPct = Math.round(25 + exp * 3);
      augmentedPct = Math.round(exp * 1.5);
      break;
    case 'P':
      automatedPct = Math.round(exp * 1);
      augmentedPct = Math.round(exp * 0.5);
      break;
    default:
      automatedPct = Math.round(exp * 2);
      augmentedPct = Math.round(30 + exp * 2);
  }

  const humanCorePct = Math.max(0, 100 - automatedPct - augmentedPct);
  return { automatedPct, augmentedPct, humanCorePct };
}

function deriveWagePremium(exp28: number, verdictCode: string): number {
  switch (verdictCode) {
    case 'I': return Math.round(10 + exp28 * 2);
    case 'E': return Math.round(20 + exp28 * 2);
    case 'D': return Math.round(-exp28 * 1.5);
    case 'P': return Math.round(exp28 * 0.5);
    default: return 0;
  }
}

// ═══════════════════════════════════════════════════════════════
//  MAIN HYDRATOR
// ═══════════════════════════════════════════════════════════════

export function hydrateCompactRoles(tuples: CompactRole[]): IndiaOccupation[] {
  return tuples.map((t): IndiaOccupation => {
    const [
      ncoCode, title, divIdx, workforceLakhs, medianPayLpa,
      exp27, exp28, out27, out28, verdictCode, empCode,
      urbanPct, eduCode, hubsCsv, headline, friction,
    ] = t;

    const verdict = VERDICT_MAP[verdictCode];
    const isImproved = verdictCode === 'I' || verdictCode === 'E';
    const taskSplit = deriveTaskSplit(exp28, verdictCode);

    return {
      id: slugify(title),
      ncoCode,
      title,
      ncoDivision: DIVISIONS[divIdx] ?? DIVISIONS[0],
      workforceLakhs,
      employmentType: EMP_MAP[empCode] ?? 'Regular Salaried',
      urbanSharePct: urbanPct,
      medianPayLpa,
      aiWagePremiumPct: deriveWagePremium(exp28, verdictCode),
      educationTier: EDU_MAP[eduCode] ?? 'Undergraduate',
      exposure2027: exp27,
      exposure2028: exp28,
      outlook2027Pct: out27,
      outlook2028Pct: out28,
      aiVerdict: verdict,
      topIndianHubs: hubsCsv.split(',').map(h => h.trim()).filter(Boolean),
      whyImprovedOrNot: {
        headline,
        isImprovedByAI: isImproved,
        primaryDrivers: [headline, friction],
        frictionOrBottleneck: friction,
        taskSplit,
      },
      pivotSkills2027: PIVOT_SKILLS[divIdx] ?? PIVOT_SKILLS[0],
      sourceTags: ['MoSPI PLFS Oct 2026', 'NITI Aayog', 'Parliament AI Report Dec 2026', 'NASSCOM 2026'],
    };
  });
}
