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

const DRIVERS: Record<number, Record<string, [string, string, string]>> = {
  0: {
    I: ['AI copilots boost coding throughput 40-60%', 'Automated code review scales QA', 'Architects gain leverage over larger systems'],
    E: ['AI-native roles emerge at ML-product intersection', 'LLM evaluation becomes a distinct discipline', 'Agentic workflow design creates senior IC tracks'],
    D: ['LLMs generate boilerplate at zero marginal cost', 'Automated testing reduces manual QA headcount', 'Junior coding tasks collapse into prompt engineering'],
    P: ['Embedded firmware needs physical-hardware integration', 'GPU ops demand rack-level expertise', 'Legacy mainframe knowledge is irreplaceable'],
  },
  1: {
    I: ['AI summarization reduces handle time 25%', 'Sentiment analytics improve CSAT scores', 'Human agents escalate to complex empathy cases'],
    E: ['AI-assisted CX orchestration emerges as a new role', 'Multilingual AI quality coaching becomes distinct', 'Conversational design creates new career tracks'],
    D: ['Voice AI handles L1 tier-1 queries autonomously', 'Chatbots resolve 60-70% of routine tickets', 'KYC/AML automated by document AI pipelines'],
    P: ['Physical document verification requires presence', 'Executive coordination needs human judgment', 'Complex escalation needs emotional intelligence'],
  },
  2: {
    I: ['AI-augmented audit tools reduce manual review 40%', 'Algorithmic trading expands analyst capacity', 'RegTech automation streamlines compliance'],
    E: ['Quant ML roles emerge at AI-finance intersection', 'DeFi & tokenization create new specializations', 'AI-driven credit scoring becomes distinct'],
    D: ['RPA automates routine bookkeeping & reconciliation', 'AI underwriting displaces manual credit assessment', 'Branch banking digitizes teller transactions'],
    P: ['Litigation requires courtroom presence & advocacy', 'Insurance field agents need relationship trust', 'Complex M&A needs human negotiation judgment'],
  },
  3: {
    I: ['Predictive maintenance reduces downtime 30%', 'Digital twins optimize production lines', 'AI quality inspection scales throughput'],
    E: ['Cobot programming emerges as a new discipline', 'AI-driven supply chain design becomes distinct', 'Green energy AI roles create new tracks'],
    D: ['RPA automates routine assembly line tasks', 'Computer vision replaces manual inspection', 'Automated ERP reduces admin headcount'],
    P: ['Physical equipment repair needs hands-on expertise', 'Construction labor requires physical presence', 'Field operations cannot be remote'],
  },
  4: {
    I: ['AI diagnostic tools enhance physician accuracy', 'Telemedicine platforms expand patient reach', 'Clinical decision support reduces errors'],
    E: ['AI radiology interpretation emerges as distinct', 'Precision medicine roles create new tracks', 'Digital therapeutics becomes a discipline'],
    D: ['AI medical coding automates documentation', 'Automated transcription displaces manual work', 'AI triage reduces front-desk headcount'],
    P: ['Surgical procedures require physical dexterity', 'Bedside nursing needs human empathy & touch', 'Community health needs rural field presence'],
  },
  5: {
    I: ['Precision agri-tech boosts yield 15-20%', 'AI crop disease detection reduces losses', 'Weather AI optimizes planting decisions'],
    E: ['Drone-based crop monitoring becomes distinct', 'Agri-fintech roles emerge at tech-farm intersection', 'Vertical farming AI creates new tracks'],
    D: ['Automated grading displaces manual sorting', 'AI market linkage reduces intermediary roles', 'Mechanization reduces manual labor demand'],
    P: ['Manual harvesting requires physical labor', 'Livestock care needs hands-on presence', 'Rural farming depends on local knowledge'],
  },
  6: {
    I: ['BIM & AI-assisted design reduce rework 25%', 'Drone surveying accelerates site mapping', 'AI safety monitoring reduces accidents'],
    E: ['Green construction tech roles emerge', '3D-printed construction becomes distinct', 'AI project optimization creates new tracks'],
    D: ['Automated quantity surveying reduces manual work', 'AI procurement displaces clerical roles', 'Drone inspection replaces manual surveys'],
    P: ['Masonry & welding require physical skill', 'Plumbing & electrical need hands-on expertise', 'On-site supervision requires presence'],
  },
  7: {
    I: ['Omnichannel AI boosts conversion 20%', 'Hyperlocal logistics optimization reduces costs', 'Personalized recommendations increase basket size'],
    E: ['Conversational commerce emerges as distinct', 'Quick-commerce AI roles create new tracks', 'Live-streaming commerce becomes a discipline'],
    D: ['Self-checkout reduces cashier demand', 'AI inventory management displaces manual stockers', 'Automated customer service reduces floor staff'],
    P: ['Food preparation requires physical skill', 'Delivery requires physical mobility', 'In-store experience needs human presence'],
  },
  8: {
    I: ['AI-personalized learning boosts outcomes 30%', 'EdTech platforms scale faculty reach', 'AI grading reduces administrative burden'],
    E: ['AI tutor design emerges as distinct discipline', 'Immersive VR learning roles create new tracks', 'AI curriculum generation becomes a specialty'],
    D: ['LLMs displace generic content writing', 'AI translation reduces subtitling demand', 'Automated SEO reduces manual optimization'],
    P: ['Classroom teaching needs human empathy', 'Civil services require field administration', 'Police & armed forces need physical presence'],
  },
  9: {
    I: ['AI neural dubbing & lip-sync unlock pan-India day-1 releases', 'AI pre-viz & virtual LED stages cut production costs 25-40%', 'AI editing & multilingual subtitles scale regional creators'],
    E: ['AI-native entertainment roles emerge at tech-creative intersection', 'Generative VFX & digital twin stages become distinct', 'AI-personalized content creates new career tracks'],
    D: ['AI voice cloning cuts multi-language dubbing costs ~10x', 'AI roto & auto-color compress post timelines 30-50%', 'Synthetic crowd generation replaces routine extras shoots'],
    P: ['Live cultural rituals & folk performances are irreplaceably human', 'Physical camera rigs & set builds require on-site presence', 'Handcrafted idols & regional crafts have zero AI replacement'],
  },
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

function generateDrivers(divIdx: number, verdictCode: string): string[] {
  const key = verdictCode === 'I' ? 'I' : verdictCode === 'E' ? 'E' : verdictCode === 'D' ? 'D' : 'P';
  const set = DRIVERS[divIdx]?.[key];
  if (set) return [...set];
  return ['AI transforms daily workflow', 'Productivity gains reshape the role', 'Task composition shifts toward human-core work'];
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
        primaryDrivers: generateDrivers(divIdx, verdictCode),
        frictionOrBottleneck: friction,
        taskSplit,
      },
      pivotSkills2027: PIVOT_SKILLS[divIdx] ?? PIVOT_SKILLS[0],
      sourceTags: ['MoSPI PLFS Oct 2026', 'NITI Aayog', 'Parliament AI Report Dec 2026', 'NASSCOM 2026'],
    };
  });
}
