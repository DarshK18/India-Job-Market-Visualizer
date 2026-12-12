import type { IndiaOccupation } from '../types/occupation';

// ═══════════════════════════════════════════════════════════════
//  Division 4 — Manufacturing, Semicon & Energy  (6 roles, 630L)
//  Division 5 — Healthcare, Pharma & Care         (5 roles, 176L)
//  Combined: 11 roles · 806.0 L total workforce
// ═══════════════════════════════════════════════════════════════

export const DIV45_MFG_HEALTH_OCCUPATIONS: IndiaOccupation[] = [
  // ─── Division 4 — Manufacturing, Semicon & Energy ─────────────

  // 1 ────────────────────────────────────────────────────────────
  {
    id: 'semiconductor-design-verification-eng',
    ncoCode: '2149',
    title: 'Semiconductor Design & Verification Engineers',
    ncoDivision: 'Manufacturing, Semicon & Energy',
    workforceLakhs: 2.5,
    employmentType: 'Regular Salaried',
    urbanSharePct: 90,
    medianPayLpa: 24.0,
    aiWagePremiumPct: 24,
    educationTier: 'STEM / Professional PG',
    exposure2027: 7.5,
    exposure2028: 8.0,
    outlook2027Pct: 29,
    outlook2028Pct: 35,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Noida', 'Gujarat', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'India Semiconductor Mission fabs and OSATs pair with AI-assisted EDA tools\u2014verification cycles compress while design complexity grows.',
      isImprovedByAI: true,
      primaryDrivers: [
        'India Semiconductor Mission: Tata-PSMC Dholera fab + Micron Sanand OSAT',
        'AI-assisted EDA tools accelerate verification and place-and-route cycles',
        'Defence-grade chip design demand from ISRO, DRDO, BEL expands talent needs',
      ],
      frictionOrBottleneck:
        'India\u2019s semiconductor talent pool is ~50K vs 250K needed by 2028; fabless startup ecosystem remains nascent.',
      taskSplit: { automatedPct: 20, augmentedPct: 50, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'AI-augmented EDA flows (Verilog + ML verification)',
      'Chiplet architecture and advanced packaging',
      'Physical design sign-off automation',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'India Semiconductor Mission', 'PIB AI@Work'],
  },

  // 2 ────────────────────────────────────────────────────────────
  {
    id: 'electronics-ev-assembly-technicians',
    ncoCode: '7242',
    title: 'Electronics & EV Assembly Technicians',
    ncoDivision: 'Manufacturing, Semicon & Energy',
    workforceLakhs: 95,
    employmentType: 'Casual / Informal',
    urbanSharePct: 45,
    medianPayLpa: 3.4,
    aiWagePremiumPct: 4,
    educationTier: 'ITI / Vocational',
    exposure2027: 2.4,
    exposure2028: 2.9,
    outlook2027Pct: 14,
    outlook2028Pct: 16,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Tamil Nadu', 'UP', 'Karnataka', 'Maharashtra'],
    whyImprovedOrNot: {
      headline:
        'PLI manufacturing boom drives hiring while robotics ROI lags Indian technician wages\u2014manual assembly stays economically dominant through 2028.',
      isImprovedByAI: false,
      primaryDrivers: [
        'PLI scheme: electronics manufacturing target $300B by 2026-27',
        'Robotics capex ROI (3\u20135 yr payback) loses to technician wages (\u20b93.4L/yr)',
        'EV assembly: Ola, Ather, Tata, Hyundai ramp localized production lines',
      ],
      frictionOrBottleneck:
        'Skill variability across MSME shops; quality standardization for export-grade electronics remains a challenge.',
      taskSplit: { automatedPct: 5, augmentedPct: 15, humanCorePct: 80 },
    },
    pivotSkills2027: [
      'AI-assisted quality inspection (computer vision)',
      'EV battery assembly and BMS diagnostics',
      'Surface-mount technology (SMT) line operation',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 3 ────────────────────────────────────────────────────────────
  {
    id: 'industrial-cnc-machine-operators',
    ncoCode: '8211',
    title: 'Industrial & CNC Machine Operators',
    ncoDivision: 'Manufacturing, Semicon & Energy',
    workforceLakhs: 165,
    employmentType: 'Casual / Informal',
    urbanSharePct: 40,
    medianPayLpa: 3.1,
    aiWagePremiumPct: 5,
    educationTier: 'ITI / Vocational',
    exposure2027: 2.8,
    exposure2028: 3.3,
    outlook2027Pct: 6,
    outlook2028Pct: 7,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Maharashtra', 'Gujarat', 'Tamil Nadu', 'Punjab'],
    whyImprovedOrNot: {
      headline:
        'Predictive-maintenance AI improves machine uptime but physical setup, tooling changes, and part loading stay irreducibly manual.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Predictive-maintenance AI reduces unplanned downtime by 25\u201340%',
        'CNC setup, fixture alignment, and tool changes require tactile human judgment',
        'Indian MSME manufacturing (60M+ units) runs on labor-intensive batch production',
      ],
      frictionOrBottleneck:
        'AI-driven optimization requires sensor retrofits that most MSME machines lack; capex barrier for IoT upgrades.',
      taskSplit: { automatedPct: 10, augmentedPct: 20, humanCorePct: 70 },
    },
    pivotSkills2027: [
      'AI predictive maintenance dashboard operation',
      'Multi-axis CNC programming (Fanuc / Siemens)',
      'Industry 4.0 IoT sensor integration',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 4 ────────────────────────────────────────────────────────────
  {
    id: 'clean-energy-solar-grid-technicians',
    ncoCode: '7241',
    title: 'Clean Energy & Solar Grid Technicians',
    ncoDivision: 'Manufacturing, Semicon & Energy',
    workforceLakhs: 42,
    employmentType: 'Casual / Informal',
    urbanSharePct: 35,
    medianPayLpa: 3.8,
    aiWagePremiumPct: 6,
    educationTier: 'ITI / Vocational',
    exposure2027: 2.1,
    exposure2028: 2.5,
    outlook2027Pct: 24,
    outlook2028Pct: 28,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Rajasthan', 'Gujarat', 'Karnataka', 'Tamil Nadu'],
    whyImprovedOrNot: {
      headline:
        '500 GW renewable rollout needs unstructured field installation and maintenance\u2014solar farms and wind sites demand physical, site-specific labor.',
      isImprovedByAI: false,
      primaryDrivers: [
        'India targets 500 GW renewable capacity by 2030\u2014massive installation pipeline',
        'Solar panel mounting, wiring, and inverter commissioning are site-specific physical tasks',
        'AI optimizes grid dispatch and fault prediction but cannot install panels on rooftops',
      ],
      frictionOrBottleneck:
        'Seasonal monsoon disruption to installation schedules; remote site safety and logistics remain challenging.',
      taskSplit: { automatedPct: 5, augmentedPct: 15, humanCorePct: 80 },
    },
    pivotSkills2027: [
      'Smart-grid SCADA and AI fault monitoring',
      'Rooftop solar installation and commissioning',
      'Battery energy storage system (BESS) maintenance',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 5 ────────────────────────────────────────────────────────────
  {
    id: 'textile-garment-msme-factory-workers',
    ncoCode: '7318',
    title: 'Textile, Garment & MSME Factory Workers',
    ncoDivision: 'Manufacturing, Semicon & Energy',
    workforceLakhs: 295,
    employmentType: 'Casual / Informal',
    urbanSharePct: 35,
    medianPayLpa: 2.2,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 1.6,
    exposure2028: 2.0,
    outlook2027Pct: 3,
    outlook2028Pct: 4,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Tiruppur', 'Surat', 'Ludhiana', 'Pan-India MSME'],
    whyImprovedOrNot: {
      headline:
        'Delicate fabric dexterity and MSME capital economics make automation unviable\u2014India\u2019s textile belt runs on human hands.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Fabric handling, stitching, and quality inspection require tactile dexterity robots cannot match cost-effectively',
        'MSME unit economics: automation capex (\u20b950L+) vs worker wage (\u20b92.2L/yr) makes ROI impossible',
        'Fast-fashion cycle demands rapid style changes that manual lines handle more flexibly',
      ],
      frictionOrBottleneck:
        'Wage stagnation and informal contracts limit skill upgrading; PLI for technical textiles benefits organized sector only.',
      taskSplit: { automatedPct: 5, augmentedPct: 10, humanCorePct: 85 },
    },
    pivotSkills2027: [
      'AI-assisted fabric defect detection (computer vision)',
      'Computerized pattern making and CAD cutting',
      'Technical textile manufacturing (meditech / composites)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 6 ────────────────────────────────────────────────────────────
  {
    id: 'defence-aerospace-systems-engineers',
    ncoCode: '2144',
    title: 'Defence & Aerospace Systems Engineers',
    ncoDivision: 'Manufacturing, Semicon & Energy',
    workforceLakhs: 30.5,
    employmentType: 'Regular Salaried',
    urbanSharePct: 80,
    medianPayLpa: 11.5,
    aiWagePremiumPct: 16,
    educationTier: 'STEM / Professional PG',
    exposure2027: 5.8,
    exposure2028: 6.4,
    outlook2027Pct: 15,
    outlook2028Pct: 18,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'Domestic defence production tailwind pairs with AI simulation and CAD\u2014Tejas, AMCA, and drone programs accelerate systems engineering.',
      isImprovedByAI: true,
      primaryDrivers: [
        'Defence export target \u20b950,000 Cr by 2028\u2014HAL, BEL, DRDO, private MSMEs ramp',
        'AI-augmented CFD/FEA simulation compresses design-validation cycles for AMCA and UAVs',
        'DRDO young-scientist pipeline and iDEX startup grants expand R&D headcount',
      ],
      frictionOrBottleneck:
        'Security clearance bottlenecks and classified-workflow constraints slow AI tool adoption in defence labs.',
      taskSplit: { automatedPct: 15, augmentedPct: 45, humanCorePct: 40 },
    },
    pivotSkills2027: [
      'AI-augmented CFD / FEA simulation workflows',
      'Systems engineering for autonomous UAVs',
      'Cyber-physical security for defence platforms',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB Defence', 'PIB AI@Work'],
  },

  // ─── Division 5 — Healthcare, Pharma & Care ───────────────────

  // 7 ────────────────────────────────────────────────────────────
  {
    id: 'physicians-surgeons-specialists',
    ncoCode: '2211',
    title: 'Physicians, Surgeons & Specialists',
    ncoDivision: 'Healthcare, Pharma & Care',
    workforceLakhs: 16,
    employmentType: 'Regular Salaried',
    urbanSharePct: 70,
    medianPayLpa: 18.5,
    aiWagePremiumPct: 12,
    educationTier: 'STEM / Professional PG',
    exposure2027: 5.4,
    exposure2028: 6.1,
    outlook2027Pct: 10,
    outlook2028Pct: 12,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Delhi-NCR', 'Mumbai', 'Bengaluru', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'Acute doctor shortage (1:1000 vs WHO 1:1000) means AI triage and radiology assist expand patient reach\u2014not replace physicians.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI radiology assist: 3\u00d7 faster X-ray/CT screening in high-volume government hospitals',
        'AI triage in Ayushman Bharat Health Account expands rural telemedicine reach',
        'Surgical robotics (da Vinci) and AI-guided procedures improve precision outcomes',
      ],
      frictionOrBottleneck:
        'Medical Council of India AI regulation is nascent; liability and insurance frameworks for AI-assisted diagnosis remain undefined.',
      taskSplit: { automatedPct: 10, augmentedPct: 40, humanCorePct: 50 },
    },
    pivotSkills2027: [
      'AI-augmented radiology and diagnostic interpretation',
      'Telemedicine platform operation for rural outreach',
      'Robotic-assisted surgical procedures',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 8 ────────────────────────────────────────────────────────────
  {
    id: 'registered-nurses-midwives',
    ncoCode: '2221',
    title: 'Registered Nurses & Midwives',
    ncoDivision: 'Healthcare, Pharma & Care',
    workforceLakhs: 46,
    employmentType: 'Regular Salaried',
    urbanSharePct: 50,
    medianPayLpa: 4.2,
    aiWagePremiumPct: 3,
    educationTier: 'Undergraduate',
    exposure2027: 2.3,
    exposure2028: 2.7,
    outlook2027Pct: 12,
    outlook2028Pct: 14,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Kerala', 'Delhi-NCR', 'Maharashtra', 'Tamil Nadu'],
    whyImprovedOrNot: {
      headline:
        'Bedside care, clinical empathy, and hospital expansion keep nursing AI-proof\u2014India needs 2.4M more nurses by 2030.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Bedside medication, wound care, and patient mobility require physical presence',
        'Clinical empathy and emotional support are irreplaceable human competencies',
        'AIAB-Bharat hospital expansion + medical tourism creates sustained demand',
      ],
      frictionOrBottleneck:
        'Nurse-to-patient ratio (1:40 in government wards) creates burnout; migration to Gulf/UK depletes domestic supply.',
      taskSplit: { automatedPct: 5, augmentedPct: 15, humanCorePct: 80 },
    },
    pivotSkills2027: [
      'AI patient-monitoring dashboard operation',
      'Telehealth nursing for remote consultation',
      'Critical care and ICU specialization',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 9 ────────────────────────────────────────────────────────────
  {
    id: 'pharma-rd-clinical-trial-scientists',
    ncoCode: '2131',
    title: 'Pharma R&D & Clinical Trial Scientists',
    ncoDivision: 'Healthcare, Pharma & Care',
    workforceLakhs: 14,
    employmentType: 'Regular Salaried',
    urbanSharePct: 85,
    medianPayLpa: 11.0,
    aiWagePremiumPct: 20,
    educationTier: 'STEM / Professional PG',
    exposure2027: 7.3,
    exposure2028: 7.9,
    outlook2027Pct: 14,
    outlook2028Pct: 18,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Hyderabad', 'Ahmedabad', 'Pune', 'Mumbai'],
    whyImprovedOrNot: {
      headline:
        'AI molecular discovery and trial analytics boost R&D productivity\u2014India\u2019s generic-drug leadership pivots to AI-augmented drug design.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI molecular screening compresses hit-to-lead from months to weeks',
        'Clinical trial analytics: AI patient matching and adverse-event prediction improve trial success',
        'India\u2019s generic pharma (\u20b94L Cr market) leverages AI for process optimization',
      ],
      frictionOrBottleneck:
        'CDSCO regulatory framework for AI-discovered molecules is evolving; IP and data-sharing concerns slow adoption.',
      taskSplit: { automatedPct: 20, augmentedPct: 50, humanCorePct: 30 },
    },
    pivotSkills2027: [
      'AI molecular discovery (AlphaFold / diffusion models)',
      'Clinical trial digital twins and biomarker analytics',
      'Regulatory science for AI-discovered therapeutics',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'NASSCOM', 'PIB AI@Work'],
  },

  // 10 ───────────────────────────────────────────────────────────
  {
    id: 'asha-community-health-care-aides',
    ncoCode: '5329',
    title: 'ASHA, Community Health & Care Aides',
    ncoDivision: 'Healthcare, Pharma & Care',
    workforceLakhs: 78,
    employmentType: 'Casual / Informal',
    urbanSharePct: 25,
    medianPayLpa: 1.9,
    aiWagePremiumPct: 2,
    educationTier: 'Below Secondary',
    exposure2027: 1.8,
    exposure2028: 2.2,
    outlook2027Pct: 6,
    outlook2028Pct: 7,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Rural Bihar', 'Rural UP', 'Rural MP', 'Pan-Rural India'],
    whyImprovedOrNot: {
      headline:
        'Rural door-to-door maternal and primary care is physically anchored\u2014ASHA workers are the last-mile health backbone of 10 lakh villages.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Door-to-door maternal tracking, immunization, and health surveys require physical village presence',
        'ASHA app (RCH portal) augments record-keeping but not home visits',
        '1.06M ASHA workers form India\u2019s National Rural Health Mission backbone',
      ],
      frictionOrBottleneck:
        'Incentive-based pay (\u20b91.9L/yr) limits retention; AI advisory apps need smartphone literacy and connectivity.',
      taskSplit: { automatedPct: 5, augmentedPct: 10, humanCorePct: 85 },
    },
    pivotSkills2027: [
      'ASHA app and RCH digital portal operation',
      'AI symptom-checker for primary triage',
      'Community health data collection and reporting',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 11 ───────────────────────────────────────────────────────────
  {
    id: 'medical-coding-diagnostic-transcriptionists',
    ncoCode: '4190',
    title: 'Medical Coding & Diagnostic Transcriptionists',
    ncoDivision: 'Healthcare, Pharma & Care',
    workforceLakhs: 22,
    employmentType: 'Regular Salaried',
    urbanSharePct: 75,
    medianPayLpa: 4.0,
    aiWagePremiumPct: 8,
    educationTier: 'Undergraduate',
    exposure2027: 9.1,
    exposure2028: 9.5,
    outlook2027Pct: -12,
    outlook2028Pct: -18,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Chennai', 'Bengaluru', 'Hyderabad', 'Coimbatore'],
    whyImprovedOrNot: {
      headline:
        'Ambient clinical LLMs convert physician speech directly into ICD-11 billing codes\u2014medical coding BPO contracts structurally.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Ambient clinical LLMs (Nabla, Abridge) transcribe and auto-code in real-time',
        'ICD-11 transition (WHO 2022 adoption) favors AI over manual code lookup',
        'US hospital back-office offshoring to India shrinks as AI handles coding in-house',
      ],
      frictionOrBottleneck:
        'Transition pathway: coding professionals can shift to clinical documentation integrity or AI training, but reskilling infrastructure is limited.',
      taskSplit: { automatedPct: 65, augmentedPct: 20, humanCorePct: 15 },
    },
    pivotSkills2027: [
      'Clinical documentation integrity (CDI) specialist',
      'AI medical-coding model training and auditing',
      'Healthcare data analytics and revenue cycle management',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },
];
