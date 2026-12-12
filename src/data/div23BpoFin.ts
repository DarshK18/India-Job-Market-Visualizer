import type { IndiaOccupation } from '../types/occupation';

// ═══════════════════════════════════════════════════════════════
//  Division 2 — BPO, KPO & Clerical Support       (6 roles, 142L)
//  Division 3 — Finance, Legal & Business Services (6 roles, 128L)
//  Combined: 12 roles · 270.0 L total workforce
// ═══════════════════════════════════════════════════════════════

export const DIV23_BPO_FIN_OCCUPATIONS: IndiaOccupation[] = [
  // ─── Division 2 — BPO, KPO & Clerical Support ────────────────

  // 1 ────────────────────────────────────────────────────────────
  {
    id: 'voice-chat-customer-support-l1-bpo',
    ncoCode: '4222',
    title: 'Voice & Chat Customer Support (L1 BPO)',
    ncoDivision: 'BPO, KPO & Clerical Support',
    workforceLakhs: 32,
    employmentType: 'Regular Salaried',
    urbanSharePct: 65,
    medianPayLpa: 3.4,
    aiWagePremiumPct: 10,
    educationTier: 'Undergraduate',
    exposure2027: 9.3,
    exposure2028: 9.7,
    outlook2027Pct: -13,
    outlook2028Pct: -19,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Bengaluru', 'Gurgaon', 'Pune', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'Multilingual voice agents and client-side insourcing cut L1 seats\u2014conversational AI resolves 60\u201380% of Tier-1 queries without human handoff.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Multilingual Indic voice agents (Sarvam, Krutrim) handle Hindi/regional Tier-1 calls at scale',
        'Global clients insourcing AI support reduces India BPO seat count by 15\u201320%',
        'Chat deflection rates exceed 70% for routine billing, password, and FAQ queries',
      ],
      frictionOrBottleneck:
        'Transitioning 32L L1 agents to higher-value CX or AI-training roles requires structured reskilling most BPOs lack.',
      taskSplit: { automatedPct: 60, augmentedPct: 20, humanCorePct: 20 },
    },
    pivotSkills2027: [
      'Complex escalation and CX quality assurance',
      'AI voice-agent training and Indic NLP evaluation',
      'Technical support (L2/L3) for SaaS products',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 2 ────────────────────────────────────────────────────────────
  {
    id: 'data-entry-back-office-clerks',
    ncoCode: '4190',
    title: 'Data Entry & Back-Office Processing Clerks',
    ncoDivision: 'BPO, KPO & Clerical Support',
    workforceLakhs: 44,
    employmentType: 'Regular Salaried',
    urbanSharePct: 60,
    medianPayLpa: 2.6,
    aiWagePremiumPct: 5,
    educationTier: 'Undergraduate',
    exposure2027: 9.6,
    exposure2028: 9.8,
    outlook2027Pct: -18,
    outlook2028Pct: -24,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Chennai', 'Hyderabad', 'Kochi', 'Indore'],
    whyImprovedOrNot: {
      headline:
        'Document AI/OCR and ERP agents eliminate manual invoice, KYC, and claims entry\u2014the largest single BPO segment contracts structurally.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Document AI (Azure DI, Google Document AI) extracts structured data from invoices/KYC at 95%+ accuracy',
        'ERP-integrated agents auto-post entries and trigger approvals without manual keying',
        'E-invoicing mandate under GST makes paper-based data entry obsolete',
      ],
      frictionOrBottleneck:
        '44L workforce faces the steepest contraction in the dataset; reskilling to data quality or analytics roles is the only viable pivot.',
      taskSplit: { automatedPct: 70, augmentedPct: 15, humanCorePct: 15 },
    },
    pivotSkills2027: [
      'Data quality engineering and exception handling',
      'RPA bot development and maintenance (UiPath / Power Automate)',
      'Business intelligence dashboard operation (Power BI)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 3 ────────────────────────────────────────────────────────────
  {
    id: 'multilingual-escalation-cx-specialists',
    ncoCode: '4223',
    title: 'Multilingual Escalation & CX Specialists',
    ncoDivision: 'BPO, KPO & Clerical Support',
    workforceLakhs: 12,
    employmentType: 'Regular Salaried',
    urbanSharePct: 75,
    medianPayLpa: 6.8,
    aiWagePremiumPct: 18,
    educationTier: 'Undergraduate',
    exposure2027: 7.4,
    exposure2028: 7.9,
    outlook2027Pct: 9,
    outlook2028Pct: 12,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Gurgaon', 'Pune', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'Real-time AI translation and accent neutralization unlock complex global accounts\u2014Indian CX talent serves 2\u00d7 more geographies.',
      isImprovedByAI: true,
      primaryDrivers: [
        'Real-time AI translation (Google, Microsoft) lets Indian agents serve EU/APAC markets in 20+ languages',
        'Accent neutralization AI reduces customer friction for offshore delivery',
        'Complex escalation, churn prevention, and VIP handling remain human-core competencies',
      ],
      frictionOrBottleneck:
        'Premium roles require cultural fluency and domain depth; transitioning from L1 to escalation needs 2\u20133 years of experience.',
      taskSplit: { automatedPct: 15, augmentedPct: 50, humanCorePct: 35 },
    },
    pivotSkills2027: [
      'AI-augmented multilingual CX platform operation',
      'Customer success management for SaaS / fintech',
      'Cross-cultural communication and escalation strategy',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 4 ────────────────────────────────────────────────────────────
  {
    id: 'general-office-admin-assistants',
    ncoCode: '4111',
    title: 'General Office & Admin Assistants',
    ncoDivision: 'BPO, KPO & Clerical Support',
    workforceLakhs: 29,
    employmentType: 'Regular Salaried',
    urbanSharePct: 55,
    medianPayLpa: 3.2,
    aiWagePremiumPct: 8,
    educationTier: 'Undergraduate',
    exposure2027: 7.8,
    exposure2028: 8.4,
    outlook2027Pct: -6,
    outlook2028Pct: -10,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Delhi-NCR', 'Mumbai', 'Bengaluru', 'Pan-India SME'],
    whyImprovedOrNot: {
      headline:
        'Workspace copilots automate scheduling, meeting minutes, and basic drafting\u2014admin headcount shrinks across corporate India.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Microsoft 365 Copilot and Google Gemini automate calendar, email triage, and document drafting',
        'AI meeting transcription and action-item extraction eliminate manual minutes',
        'Expense and travel management automation reduces admin coordination overhead',
      ],
      frictionOrBottleneck:
        'SME offices lag in SaaS adoption; physical coordination (visitor management, facilities) persists as a floor.',
      taskSplit: { automatedPct: 45, augmentedPct: 25, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'Digital workplace administration (M365 / Google Workspace)',
      'HR operations and employee experience coordination',
      'Facilities and event management',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 5 ────────────────────────────────────────────────────────────
  {
    id: 'hr-recruiters-talent-ops',
    ncoCode: '2424',
    title: 'HR Recruiters & Talent Ops',
    ncoDivision: 'BPO, KPO & Clerical Support',
    workforceLakhs: 11,
    employmentType: 'Regular Salaried',
    urbanSharePct: 75,
    medianPayLpa: 7.5,
    aiWagePremiumPct: 14,
    educationTier: 'Undergraduate',
    exposure2027: 7.2,
    exposure2028: 7.8,
    outlook2027Pct: 3,
    outlook2028Pct: 5,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Gurgaon', 'Mumbai', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'AI automates screening and sourcing while humans pivot to skills-based hiring, retention, and employer branding.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI resume screening and candidate matching reduce sourcing time by 60\u201380%',
        'Skills-based hiring platforms (HackerRank, iMocha) replace degree filtering with assessments',
        'Retention, DEI, and employer branding remain human-judgment domains',
      ],
      frictionOrBottleneck:
        'AI bias in screening tools raises fairness concerns; recruiter roles bifurcate into high-value strategic vs automated-routine tiers.',
      taskSplit: { automatedPct: 30, augmentedPct: 45, humanCorePct: 25 },
    },
    pivotSkills2027: [
      'AI-augmented sourcing and candidate assessment platforms',
      'Skills-based hiring framework design',
      'People analytics and retention strategy',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'Naukri JobSpeak'],
  },

  // 6 ────────────────────────────────────────────────────────────
  {
    id: 'procurement-supply-chain-coordinators',
    ncoCode: '2425',
    title: 'Procurement & Supply Chain Coordinators',
    ncoDivision: 'BPO, KPO & Clerical Support',
    workforceLakhs: 14,
    employmentType: 'Regular Salaried',
    urbanSharePct: 65,
    medianPayLpa: 8.2,
    aiWagePremiumPct: 15,
    educationTier: 'Undergraduate',
    exposure2027: 6.8,
    exposure2028: 7.4,
    outlook2027Pct: 8,
    outlook2028Pct: 10,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Mumbai', 'Bengaluru', 'Delhi-NCR', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'AI demand forecasting improves margins while vendor negotiation and supplier relationships stay human-bound.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI demand forecasting reduces inventory carrying cost by 15\u201325%',
        'Automated PO generation and invoice matching streamline procurement workflows',
        'Vendor negotiation, supplier risk assessment, and relationship management remain human-core',
      ],
      frictionOrBottleneck:
        'Indian SME supply chains lack data maturity for AI forecasting; ERP adoption gap limits AI tool leverage.',
      taskSplit: { automatedPct: 25, augmentedPct: 45, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'AI demand forecasting and inventory optimization tools',
      'Strategic sourcing and supplier risk management',
      'Sustainable procurement and ESG compliance',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // ─── Division 3 — Finance, Legal & Business Services ─────────

  // 7 ────────────────────────────────────────────────────────────
  {
    id: 'chartered-accountants-tax-advisors',
    ncoCode: '2421',
    title: 'Chartered Accountants & Tax Advisors',
    ncoDivision: 'Finance, Legal & Business Services',
    workforceLakhs: 22,
    employmentType: 'Regular Salaried',
    urbanSharePct: 80,
    medianPayLpa: 12.5,
    aiWagePremiumPct: 16,
    educationTier: 'STEM / Professional PG',
    exposure2027: 8.1,
    exposure2028: 8.6,
    outlook2027Pct: 7,
    outlook2028Pct: 9,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Mumbai', 'Delhi-NCR', 'Bengaluru', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'GST return prep and audit fieldwork are automated; statutory sign-off, advisory, and tax strategy remain human-bound.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI automates GST reconciliation, TDS matching, and audit sampling\u2014compliance prep compresses 40\u201360%',
        'ICAI embraces AI tools in revised curriculum; advisory and forensic accounting demand grows',
        'Faceless assessment and e-verification push digitization across tax practice',
      ],
      frictionOrBottleneck:
        'ICAI membership growth (1.3L new CAs/yr) outpaces advisory demand; mid-tier firms face margin pressure from automation.',
      taskSplit: { automatedPct: 30, augmentedPct: 45, humanCorePct: 25 },
    },
    pivotSkills2027: [
      'AI-augmented audit analytics and fraud detection',
      'International tax and transfer pricing advisory',
      'Forensic accounting and ESG assurance',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 8 ────────────────────────────────────────────────────────────
  {
    id: 'accounting-bookkeeping-audit-clerks',
    ncoCode: '4113',
    title: 'Accounting, Bookkeeping & Audit Clerks',
    ncoDivision: 'Finance, Legal & Business Services',
    workforceLakhs: 38,
    employmentType: 'Regular Salaried',
    urbanSharePct: 55,
    medianPayLpa: 3.8,
    aiWagePremiumPct: 8,
    educationTier: 'Undergraduate',
    exposure2027: 8.9,
    exposure2028: 9.4,
    outlook2027Pct: -10,
    outlook2028Pct: -15,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Mumbai', 'Delhi-NCR', 'Ahmedabad', 'Pan-India SME'],
    whyImprovedOrNot: {
      headline:
        'Automated ledger reconciliation and e-invoicing shrink clerical staffing\u2014routine bookkeeping is the most automatable finance task.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Automated bank reconciliation and ledger matching achieve 95%+ straight-through processing',
        'GST e-invoicing mandate eliminates manual invoice entry for registered businesses',
        'AI-powered Tally and Zoho Books auto-categorize transactions and generate financial statements',
      ],
      frictionOrBottleneck:
        '38L clerks face structural contraction; pivot to analytics or advisory requires accounting certification upgrade.',
      taskSplit: { automatedPct: 55, augmentedPct: 25, humanCorePct: 20 },
    },
    pivotSkills2027: [
      'Financial data analytics and dashboard reporting',
      'AI-augmented bookkeeping platform operation (Zoho / Tally)',
      'GST compliance and indirect tax advisory',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 9 ────────────────────────────────────────────────────────────
  {
    id: 'bfsi-relationship-managers-wealth-advisors',
    ncoCode: '2413',
    title: 'BFSI Relationship Managers & Wealth Advisors',
    ncoDivision: 'Finance, Legal & Business Services',
    workforceLakhs: 26,
    employmentType: 'Regular Salaried',
    urbanSharePct: 60,
    medianPayLpa: 8.5,
    aiWagePremiumPct: 15,
    educationTier: 'Undergraduate',
    exposure2027: 6.5,
    exposure2028: 7.1,
    outlook2027Pct: 11,
    outlook2028Pct: 13,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Mumbai', 'Bengaluru', 'Delhi-NCR', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'AI research copilots let advisors serve 2\u00d7 more Tier-2/3 Indian investors\u2014SIP and retail boom meets AI-augmented advice.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI portfolio research and risk profiling copilots expand advisor capacity 2\u00d7',
        'India retail investor boom: 14 Cr+ demat accounts (2025) drives wealth management demand',
        'Tier-2/3 city expansion: AI tools bridge research gaps for advisors in emerging markets',
      ],
      frictionOrBottleneck:
        'SEBI robo-advisory regulations and fee disclosure norms reshape compensation; relationship trust remains human-core.',
      taskSplit: { automatedPct: 20, augmentedPct: 50, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'AI-augmented portfolio advisory and risk profiling',
      'Retirement and estate planning for HNI clients',
      'Digital wealth platform operations (fintech integration)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 10 ───────────────────────────────────────────────────────────
  {
    id: 'corporate-lawyers-compliance-counsels',
    ncoCode: '2422',
    title: 'Corporate Lawyers & Compliance Counsels',
    ncoDivision: 'Finance, Legal & Business Services',
    workforceLakhs: 14,
    employmentType: 'Regular Salaried',
    urbanSharePct: 82,
    medianPayLpa: 14.0,
    aiWagePremiumPct: 18,
    educationTier: 'STEM / Professional PG',
    exposure2027: 8.0,
    exposure2028: 8.5,
    outlook2027Pct: 8,
    outlook2028Pct: 11,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Mumbai', 'Delhi-NCR', 'Bengaluru', 'Gurgaon'],
    whyImprovedOrNot: {
      headline:
        'Faster drafting boosts leverage while DPDP Act compliance and AI liability litigation grow caseloads\u2014demand expands on both sides.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI contract drafting and due-diligence review compress turnaround by 50\u201370%',
        'DPDP Act 2023 creates new compliance advisory demand across corporate India',
        'AI liability, IP, and ethical-AI litigation emerges as a new practice area',
      ],
      frictionOrBottleneck:
        'Bar Council of India AI practice rules are undefined; billable-hour models face pressure from AI-accelerated delivery.',
      taskSplit: { automatedPct: 25, augmentedPct: 45, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'AI-augmented contract drafting and due diligence',
      'DPDP Act compliance and data governance advisory',
      'AI liability and emerging-tech litigation',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 11 ───────────────────────────────────────────────────────────
  {
    id: 'paralegals-lpo-document-reviewers',
    ncoCode: '2429',
    title: 'Paralegals & LPO Document Reviewers',
    ncoDivision: 'Finance, Legal & Business Services',
    workforceLakhs: 12,
    employmentType: 'Regular Salaried',
    urbanSharePct: 78,
    medianPayLpa: 4.5,
    aiWagePremiumPct: 10,
    educationTier: 'Undergraduate',
    exposure2027: 9.0,
    exposure2028: 9.5,
    outlook2027Pct: -15,
    outlook2028Pct: -21,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Gurgaon', 'Bengaluru', 'Mumbai', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'Legal LLMs automate e-discovery, redlining, and clause review\u2014India\u2019s LPO sector contracts as AI handles document-heavy review in-house.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Legal LLMs (Harvey, CoCounsel) automate e-discovery and document review at 90%+ precision',
        'AI contract redlining and clause benchmarking compress LPO turnaround times',
        'US/UK law firms bring document review in-house with AI, reducing India LPO offshoring',
      ],
      frictionOrBottleneck:
        '12L LPO workforce concentrated in 3\u20134 cities; pivot to litigation support or compliance requires law degree upgrade.',
      taskSplit: { automatedPct: 65, augmentedPct: 20, humanCorePct: 15 },
    },
    pivotSkills2027: [
      'Legal AI platform operation and quality auditing',
      'Litigation support and e-discovery strategy',
      'Regulatory compliance and corporate secretarial practice',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 12 ───────────────────────────────────────────────────────────
  {
    id: 'product-managers-business-analysts-gcc',
    ncoCode: '2423',
    title: 'Product Managers & Business Analysts (GCC/Tech)',
    ncoDivision: 'Finance, Legal & Business Services',
    workforceLakhs: 16,
    employmentType: 'Regular Salaried',
    urbanSharePct: 85,
    medianPayLpa: 18.0,
    aiWagePremiumPct: 22,
    educationTier: 'STEM / Professional PG',
    exposure2027: 8.2,
    exposure2028: 8.7,
    outlook2027Pct: 12,
    outlook2028Pct: 15,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Gurgaon', 'Pune'],
    whyImprovedOrNot: {
      headline:
        'Domain-AI hybrids convert business workflows into agentic products\u2014PMs who bridge industry depth with AI capability capture the highest premiums.',
      isImprovedByAI: true,
      primaryDrivers: [
        'GCC product orgs building internal AI agents and copilots need domain-savvy PMs',
        'AI-augmented user research and analytics compress discovery-to-spec cycles',
        'Agentic product design (workflow automation, RAG apps) is a net-new PM category',
      ],
      frictionOrBottleneck:
        'Supply gap: PMs with both deep domain expertise and AI architecture literacy are rare; ramp time is 12\u201318 months.',
      taskSplit: { automatedPct: 15, augmentedPct: 50, humanCorePct: 35 },
    },
    pivotSkills2027: [
      'Agentic product design and AI workflow orchestration',
      'AI-augmented user research and data-driven prioritization',
      'Domain-specific AI product strategy (fintech / healthtech / SaaS)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'NITI Aayog', 'PIB AI@Work'],
  },
];
