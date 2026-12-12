import type { IndiaOccupation } from '../types/occupation';

// ═══════════════════════════════════════════════════════════════
//  Division 1 — IT, Software & AI/GCCs
//  9 roles · 64.0 L total workforce
// ═══════════════════════════════════════════════════════════════

export const DIV1_IT_OCCUPATIONS: IndiaOccupation[] = [
  // 1 ────────────────────────────────────────────────────────────
  {
    id: 'ai-ml-genai-engineers',
    ncoCode: '2519',
    title: 'AI/ML & GenAI Engineers',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 4.2,
    employmentType: 'Regular Salaried',
    urbanSharePct: 90,
    medianPayLpa: 22.0,
    aiWagePremiumPct: 28,
    educationTier: 'STEM / Professional PG',
    exposure2027: 9.2,
    exposure2028: 9.5,
    outlook2027Pct: 34,
    outlook2028Pct: 40,
    aiVerdict: 'Emerging / AI-Native',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'AI-native roles at the epicenter of India\u2019s transformation\u2014demand explodes as GCCs pivot to ML and IndiaAI builds GPU infrastructure.',
      isImprovedByAI: true,
      primaryDrivers: [
        '~70% of new GCCs focus on AI/ML capabilities',
        'IndiaAI mission: 38,000-GPU compute buildout',
        'Domestic LLM startups (Krutrim, Sarvam, Ola Maps) scaling teams',
      ],
      frictionOrBottleneck:
        'Severe talent supply gap\u2014demand exceeds supply 3:1; PhD-level ML talent remains scarce in India.',
      taskSplit: { automatedPct: 15, augmentedPct: 55, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'PyTorch / JAX distributed training',
      'LLM fine-tuning & RAG architecture',
      'GPU cluster orchestration (Kubernetes + CUDA)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'NASSCOM', 'PIB AI@Work'],
  },

  // 2 ────────────────────────────────────────────────────────────
  {
    id: 'cloud-native-ai-devops-mlops',
    ncoCode: '3514',
    title: 'Cloud-Native AI DevOps & MLOps',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 3.1,
    employmentType: 'Regular Salaried',
    urbanSharePct: 88,
    medianPayLpa: 19.5,
    aiWagePremiumPct: 26,
    educationTier: 'STEM / Professional PG',
    exposure2027: 8.4,
    exposure2028: 8.8,
    outlook2027Pct: 38,
    outlook2028Pct: 42,
    aiVerdict: 'Emerging / AI-Native',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'AI reliability demands surge as only 20% of devs trust AI in production\u2014MLOps becomes the critical bridge from prototype to deployment.',
      isImprovedByAI: true,
      primaryDrivers: [
        'Only ~20% of devs trust AI in live production environments',
        '+40% YoY demand for AI reliability and observability tooling',
        'Enterprise MLOps adoption (MLflow, Kubeflow) accelerates across GCCs',
      ],
      frictionOrBottleneck:
        'Cultural inertia\u2014Indian enterprises slow to adopt CI/CD for ML; legacy ops teams lack ML literacy.',
      taskSplit: { automatedPct: 25, augmentedPct: 50, humanCorePct: 25 },
    },
    pivotSkills2027: [
      'MLOps pipeline orchestration (Kubeflow / Airflow)',
      'AI observability & drift monitoring',
      'Cloud-native Kubernetes security',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 3 ────────────────────────────────────────────────────────────
  {
    id: 'senior-staff-software-architects',
    ncoCode: '2511',
    title: 'Senior & Staff Software Architects',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 11.5,
    employmentType: 'Regular Salaried',
    urbanSharePct: 88,
    medianPayLpa: 26.0,
    aiWagePremiumPct: 24,
    educationTier: 'STEM / Professional PG',
    exposure2027: 8.8,
    exposure2028: 9.1,
    outlook2027Pct: 14,
    outlook2028Pct: 18,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'AI coding tools amplify senior architects 10\u201320%\u2014experienced devs capture disproportionate productivity gains.',
      isImprovedByAI: true,
      primaryDrivers: [
        '10\u201320% SDLC speedup amplifies senior developer output',
        '13\u201316 year experience hiring surged 54% YoY',
        'Architecture and system design remain human-core strategic work',
      ],
      frictionOrBottleneck:
        'Senior talent pool is finite; ramp time for AI-augmented architecture practices is 6\u201312 months.',
      taskSplit: { automatedPct: 20, augmentedPct: 45, humanCorePct: 35 },
    },
    pivotSkills2027: [
      'AI-augmented system design patterns',
      'Distributed architecture for AI workloads',
      'Technical leadership for AI-native teams',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'Naukri JobSpeak'],
  },

  // 4 ────────────────────────────────────────────────────────────
  {
    id: 'junior-entry-level-coders',
    ncoCode: '2512',
    title: 'Junior / Entry-Level Boilerplate Coders',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 16.0,
    employmentType: 'Regular Salaried',
    urbanSharePct: 82,
    medianPayLpa: 4.2,
    aiWagePremiumPct: 15,
    educationTier: 'Undergraduate',
    exposure2027: 9.4,
    exposure2028: 9.7,
    outlook2027Pct: -11,
    outlook2028Pct: -16,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Noida'],
    whyImprovedOrNot: {
      headline:
        'Coding agents automate CRUD and boilerplate\u2014IT revenue grows 6.1% but headcount only 2.3%, decoupling output from hiring.',
      isImprovedByAI: false,
      primaryDrivers: [
        'AI coding agents (Copilot, Cursor, Claude) automate CRUD/boilerplate',
        'IT revenue (+6.1%) decoupled from headcount (+2.3%)',
        'Entry-level commoditization: routine tickets resolved by AI',
      ],
      frictionOrBottleneck:
        'Lack of structured reskilling pathways for displaced entry-level coders; college curricula lag industry needs.',
      taskSplit: { automatedPct: 60, augmentedPct: 25, humanCorePct: 15 },
    },
    pivotSkills2027: [
      'AI-assisted full-stack development',
      'System design fundamentals',
      'Domain-specific business logic (fintech / healthtech)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 5 ────────────────────────────────────────────────────────────
  {
    id: 'manual-qa-software-testers',
    ncoCode: '2523',
    title: 'Manual QA & Software Testers',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 8.5,
    employmentType: 'Regular Salaried',
    urbanSharePct: 80,
    medianPayLpa: 5.5,
    aiWagePremiumPct: 12,
    educationTier: 'Undergraduate',
    exposure2027: 9.1,
    exposure2028: 9.5,
    outlook2027Pct: -14,
    outlook2028Pct: -20,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Chennai', 'Pune'],
    whyImprovedOrNot: {
      headline:
        'Self-healing CI pipelines and AI test generation compress the manual QA pyramid\u2014automated coverage replaces human test execution.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Self-healing CI pipelines auto-generate and maintain test suites',
        'AI test generation covers edge cases faster than manual exploration',
        'Manual QA pyramid compresses: execution automated, strategy remains human',
      ],
      frictionOrBottleneck:
        'Mid-career QA professionals face steep reskilling curve; shift to automation engineering requires coding proficiency.',
      taskSplit: { automatedPct: 55, augmentedPct: 25, humanCorePct: 20 },
    },
    pivotSkills2027: [
      'AI-augmented test automation (Playwright / Cypress)',
      'Security and performance testing',
      'Test strategy & quality engineering',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'Naukri JobSpeak'],
  },

  // 6 ────────────────────────────────────────────────────────────
  {
    id: 'cybersecurity-ai-safety-engineers',
    ncoCode: '2527',
    title: 'Cybersecurity & AI Safety Engineers',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 3.8,
    employmentType: 'Regular Salaried',
    urbanSharePct: 88,
    medianPayLpa: 18.5,
    aiWagePremiumPct: 25,
    educationTier: 'STEM / Professional PG',
    exposure2027: 7.6,
    exposure2028: 8.2,
    outlook2027Pct: 26,
    outlook2028Pct: 31,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Delhi-NCR'],
    whyImprovedOrNot: {
      headline:
        'AI attack surfaces and DPDP Act mandates expand hiring\u2014AI augments threat detection while human judgment governs response.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI-generated attack vectors expand threat surface complexity',
        'DPDP Act 2023 and Ethical AI mandates drive compliance hiring',
        'AI augments threat detection: 3\u00d7 faster anomaly identification',
      ],
      frictionOrBottleneck:
        'Cybersecurity talent gap: India needs 200K+ professionals vs ~40K available; certification pipelines insufficient.',
      taskSplit: { automatedPct: 30, augmentedPct: 45, humanCorePct: 25 },
    },
    pivotSkills2027: [
      'AI threat detection & response automation',
      'DPDP compliance and data governance',
      'Cloud security architecture (Zero Trust)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 7 ────────────────────────────────────────────────────────────
  {
    id: 'data-engineers-ai-pipeline',
    ncoCode: '2514',
    title: 'Data Engineers & AI Pipeline Architects',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 6.2,
    employmentType: 'Regular Salaried',
    urbanSharePct: 85,
    medianPayLpa: 16.0,
    aiWagePremiumPct: 22,
    educationTier: 'STEM / Professional PG',
    exposure2027: 8.3,
    exposure2028: 8.7,
    outlook2027Pct: 22,
    outlook2028Pct: 26,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'Enterprise RAG adoption and clean data pipelines drive demand\u201487% of Indian firms pursue AI initiatives requiring robust data infrastructure.',
      isImprovedByAI: true,
      primaryDrivers: [
        '87% of Indian firms pursuing AI need clean data pipelines',
        'Enterprise RAG architecture demands structured + unstructured data integration',
        'AI pipeline tooling (dbt, Airflow, Databricks) adoption surges',
      ],
      frictionOrBottleneck:
        'Legacy data infrastructure in Indian enterprises creates migration friction; data quality remains a bottleneck.',
      taskSplit: { automatedPct: 25, augmentedPct: 50, humanCorePct: 25 },
    },
    pivotSkills2027: [
      'RAG pipeline architecture (vector DBs + embeddings)',
      'Data quality & governance automation',
      'Real-time streaming (Kafka / Flink) for AI',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'NITI Aayog'],
  },

  // 8 ────────────────────────────────────────────────────────────
  {
    id: 'data-centre-gpu-infra-ops',
    ncoCode: '3521',
    title: 'Data Centre Controllers & GPU Infra Ops',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 1.7,
    employmentType: 'Regular Salaried',
    urbanSharePct: 80,
    medianPayLpa: 11.5,
    aiWagePremiumPct: 18,
    educationTier: 'ITI / Vocational',
    exposure2027: 4.2,
    exposure2028: 4.8,
    outlook2027Pct: 32,
    outlook2028Pct: 36,
    aiVerdict: 'Emerging / AI-Native',
    topIndianHubs: ['Mumbai', 'Chennai', 'Noida', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'Hyperscale and GPU cluster buildout needs physical operations talent\u2014India\u2019s data centre capacity doubles as AI compute demand surges.',
      isImprovedByAI: true,
      primaryDrivers: [
        'India data centre capacity doubling 2025\u20132028',
        '38,000-GPU IndiaAI mission requires physical ops expertise',
        'Hyperscale campuses (Mumbai, Chennai, Noida, Hyderabad) expand',
      ],
      frictionOrBottleneck:
        'Specialized GPU cluster operations skills are nascent in India; power and cooling infrastructure constraints limit scale.',
      taskSplit: { automatedPct: 10, augmentedPct: 30, humanCorePct: 60 },
    },
    pivotSkills2027: [
      'GPU cluster orchestration & scheduling',
      'Data centre power / cooling optimization',
      'Edge computing infrastructure',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 9 ────────────────────────────────────────────────────────────
  {
    id: 'ai-trainers-indic-rlhf-evaluators',
    ncoCode: '4190',
    title: 'AI Trainers, Indic RLHF & Safety Evaluators',
    ncoDivision: 'IT, Software & AI/GCCs',
    workforceLakhs: 9.0,
    employmentType: 'Regular Salaried',
    urbanSharePct: 70,
    medianPayLpa: 4.8,
    aiWagePremiumPct: 14,
    educationTier: 'Undergraduate',
    exposure2027: 8.9,
    exposure2028: 8.5,
    outlook2027Pct: 28,
    outlook2028Pct: 20,
    aiVerdict: 'Emerging / AI-Native',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'Indic LLM fine-tuning and red-teaming absorb transitioning BPO talent\u2014human feedback remains essential for culturally grounded AI.',
      isImprovedByAI: true,
      primaryDrivers: [
        'Indic LLM fine-tuning (22 scheduled languages) demands native annotators',
        'RLHF and safety red-teaming require human judgment on edge cases',
        'Absorbs transitioning BPO / call-centre talent into AI data ops',
      ],
      frictionOrBottleneck:
        'Wage compression risk\u2014RLHF annotation is lower-paid than engineering; career progression pathways unclear.',
      taskSplit: { automatedPct: 20, augmentedPct: 40, humanCorePct: 40 },
    },
    pivotSkills2027: [
      'Indic NLP evaluation & benchmarking',
      'AI safety red-teaming methodology',
      'Prompt engineering & instruction tuning',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },
];
