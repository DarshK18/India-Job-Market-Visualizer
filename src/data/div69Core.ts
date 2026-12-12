import type { IndiaOccupation } from '../types/occupation';

// ═══════════════════════════════════════════════════════════════
//  Division 6 — Agriculture & Allied Sectors          (4 roles, 2,800L)
//  Division 7 — Construction, Trades & Logistics      (5 roles, 1,238L)
//  Division 8 — Retail, Hospitality & Gig Economy     (4 roles,   915L)
//  Division 9 — Education, Media & Public Services    (3 roles,   340L)
//  Combined: 16 roles · 5,293.0 L / 52.93 Cr total workforce
//  Recalibrated to PIB/MoSPI Usual Status 64.33 Cr (Oct 2026 PLFS CWS:
//  LFPR 55.7%, WPR 53.0%, UR 4.9% — Rural 4.2%, Urban 6.7%)
// ═══════════════════════════════════════════════════════════════

export const DIV69_CORE_OCCUPATIONS: IndiaOccupation[] = [
  // ─── Division 6 — Agriculture & Allied Sectors ───────────────

  // 1 ────────────────────────────────────────────────────────────
  {
    id: 'smallholder-cultivators-farmers',
    ncoCode: '6111',
    title: 'Smallholder Cultivators & Farmers',
    ncoDivision: 'Agriculture & Allied Sectors',
    workforceLakhs: 1610,
    employmentType: 'Self-Employed',
    urbanSharePct: 15,
    medianPayLpa: 1.8,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 1.4,
    exposure2028: 1.8,
    outlook2027Pct: -1,
    outlook2028Pct: -2,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Rural UP', 'Rural Bihar', 'Rural Maharashtra', 'Rural Punjab'],
    whyImprovedOrNot: {
      headline:
        'Vernacular AI weather and mandi-price advisories aid yield decisions, but physical farming\u2014ploughing, sowing, harvesting\u2014stays irreducibly manual.',
      isImprovedByAI: false,
      primaryDrivers: [
        'AI advisory apps (Kisan Suvidha, DeHaat) provide vernacular weather and market-price guidance',
        'Physical field operations\u2014ploughing, transplanting, harvesting\u2014require manual labor and climate-dependent timing',
        'Smallholder economics (avg 1.08 ha holding) make mechanization capex unviable for 86% of farmers',
      ],
      frictionOrBottleneck:
        'Smartphone penetration and connectivity gaps in rural India limit AI advisory reach; fragmented land holdings prevent scale-based automation.',
      taskSplit: { automatedPct: 5, augmentedPct: 15, humanCorePct: 80 },
    },
    pivotSkills2027: [
      'AI-augmented crop advisory app operation',
      'Digital mandi trading and e-NWR platforms',
      'Precision agriculture basics (soil sensors, drip irrigation)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 2 ────────────────────────────────────────────────────────────
  {
    id: 'agricultural-field-labourers',
    ncoCode: '9211',
    title: 'Agricultural Field Labourers',
    ncoDivision: 'Agriculture & Allied Sectors',
    workforceLakhs: 925,
    employmentType: 'Casual / Informal',
    urbanSharePct: 15,
    medianPayLpa: 1.5,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 0.9,
    exposure2028: 1.1,
    outlook2027Pct: -2,
    outlook2028Pct: -2,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Rural Bihar', 'Rural UP', 'Rural MP', 'Pan-Rural India'],
    whyImprovedOrNot: {
      headline:
        'Seasonal manual field labor with near-zero software exposure\u2014the lowest AI exposure score in the entire 48-role dataset.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Manual sowing, weeding, harvesting, and threshing in unstructured outdoor environments',
        'Near-zero digital task content; daily wage (\u20b9300\u2013400) makes any automation capex irrelevant',
        'Seasonal migration patterns and informal employment defy algorithmic scheduling or management',
      ],
      frictionOrBottleneck:
        '890L workforce faces income stagnation, not displacement; MGNREGA remains the primary income floor.',
      taskSplit: { automatedPct: 2, augmentedPct: 5, humanCorePct: 93 },
    },
    pivotSkills2027: [
      'Basic digital literacy and smartphone operation',
      'Farm equipment operation (mini-tillers, sprayers)',
      'MGNREGA work-site supervision',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 3 ────────────────────────────────────────────────────────────
  {
    id: 'dairy-poultry-fisheries-workers',
    ncoCode: '6121',
    title: 'Dairy, Poultry & Fisheries Workers',
    ncoDivision: 'Agriculture & Allied Sectors',
    workforceLakhs: 250,
    employmentType: 'Self-Employed',
    urbanSharePct: 25,
    medianPayLpa: 2.1,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 1.3,
    exposure2028: 1.6,
    outlook2027Pct: 3,
    outlook2028Pct: 4,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Rural Gujarat', 'Rural AP', 'Rural TN', 'Rural Punjab'],
    whyImprovedOrNot: {
      headline:
        'Hands-on livestock care and cooperative milk collection stay physical\u2014India\u2019s dairy cooperative model runs on human labor.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Daily milking, feeding, and animal health monitoring require physical presence and tactile judgment',
        'Cooperative collection (Amul, Mother Dairy) relies on human-managed chilling and logistics',
        'Poultry and fisheries involve unstructured animal handling that resists automation',
      ],
      frictionOrBottleneck:
        'AI livestock monitoring exists but requires sensor infrastructure beyond smallholder reach.',
      taskSplit: { automatedPct: 5, augmentedPct: 10, humanCorePct: 85 },
    },
    pivotSkills2027: [
      'AI livestock health monitoring app operation',
      'Cooperative dairy management systems',
      'Aquaculture water-quality sensor operation',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 4 ────────────────────────────────────────────────────────────
  {
    id: 'agri-tech-drone-advisory-specialists',
    ncoCode: '2139',
    title: 'Agri-Tech & Drone Advisory Specialists',
    ncoDivision: 'Agriculture & Allied Sectors',
    workforceLakhs: 15,
    employmentType: 'Regular Salaried',
    urbanSharePct: 55,
    medianPayLpa: 5.5,
    aiWagePremiumPct: 15,
    educationTier: 'Undergraduate',
    exposure2027: 5.2,
    exposure2028: 5.9,
    outlook2027Pct: 22,
    outlook2028Pct: 26,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Bengaluru', 'Hyderabad', 'Pune', 'Indore'],
    whyImprovedOrNot: {
      headline:
        'Satellite AI crop diagnostics and Kisan Drone programs grow rural tech roles\u2014India\u2019s agri-tech sector crosses \u20b930B valuation.',
      isImprovedByAI: true,
      primaryDrivers: [
        'Satellite + drone-based crop health diagnostics (Ninjacart, DeHaat, Cropin) scale across 10M+ farmers',
        'DGCA drone rules enable Kisan Drone program for spraying and surveying',
        'AI yield prediction and supply-chain optimization absorb agri-econ graduates',
      ],
      frictionOrBottleneck:
        'Rural connectivity and farmer trust in AI advisories remain adoption barriers; seasonal revenue limits hiring.',
      taskSplit: { automatedPct: 15, augmentedPct: 50, humanCorePct: 35 },
    },
    pivotSkills2027: [
      'Drone-based crop surveillance and NDVI analysis',
      'AI yield prediction and market-price forecasting',
      'Vernacular agri-tech product management',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // ─── Division 7 — Construction, Trades & Logistics ───────────

  // 5 ────────────────────────────────────────────────────────────
  {
    id: 'construction-masons-carpenters-site-labour',
    ncoCode: '7112',
    title: 'Construction Masons, Carpenters & Site Labour',
    ncoDivision: 'Construction, Trades & Logistics',
    workforceLakhs: 710,
    employmentType: 'Casual / Informal',
    urbanSharePct: 35,
    medianPayLpa: 2.4,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 0.8,
    exposure2028: 1.0,
    outlook2027Pct: 5,
    outlook2028Pct: 6,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Delhi-NCR', 'Mumbai', 'Bengaluru', 'Pan-India Infra'],
    whyImprovedOrNot: {
      headline:
        'National infrastructure capex (\u20b911.8L Cr) and unstructured sites keep exposure near zero\u2014robotics is economically unviable for Indian construction.',
      isImprovedByAI: false,
      primaryDrivers: [
        '\u20b911.8L Cr national infrastructure capex drives sustained demand for manual construction labor',
        'Unstructured sites, varied materials, and climate exposure resist robotic standardization',
        'Daily wage economics (\u20b9450\u2013700) make any automation capex irrelevant for 90% of sites',
      ],
      frictionOrBottleneck:
        'Informal employment and safety standards remain poor; skill certification (NSDC) reaches <10% of workers.',
      taskSplit: { automatedPct: 2, augmentedPct: 5, humanCorePct: 93 },
    },
    pivotSkills2027: [
      'AI-assisted site safety monitoring (computer vision)',
      'Prefab and modular construction techniques',
      'NSDC skill certification in specialized trades',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 6 ────────────────────────────────────────────────────────────
  {
    id: 'electricians-plumbers-hvac-technicians',
    ncoCode: '7242',
    title: 'Electricians, Plumbers & AC/HVAC Technicians',
    ncoDivision: 'Construction, Trades & Logistics',
    workforceLakhs: 145,
    employmentType: 'Self-Employed',
    urbanSharePct: 55,
    medianPayLpa: 3.5,
    aiWagePremiumPct: 2,
    educationTier: 'ITI / Vocational',
    exposure2027: 1.5,
    exposure2028: 1.9,
    outlook2027Pct: 9,
    outlook2028Pct: 11,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Delhi-NCR', 'Mumbai', 'Bengaluru', 'Pan-Urban India'],
    whyImprovedOrNot: {
      headline:
        'Urban housing and cooling demand require on-site physical diagnostics\u2014skilled trades remain among the most AI-proof occupations.',
      isImprovedByAI: false,
      primaryDrivers: [
        'On-site fault diagnosis, wiring, and pipe fitting require tactile judgment in varied building environments',
        'Urban housing boom + AC penetration growth drives HVAC technician demand',
        'AI diagnostic apps assist but cannot replace hands-on repair and installation',
      ],
      frictionOrBottleneck:
        'ITI pipeline produces only 1.5L skilled tradespersons/yr vs 5L+ demand; informal apprenticeship dominates.',
      taskSplit: { automatedPct: 5, augmentedPct: 15, humanCorePct: 80 },
    },
    pivotSkills2027: [
      'AI diagnostic apps for HVAC and electrical troubleshooting',
      'Smart home IoT installation and configuration',
      'Solar rooftop installation and maintenance',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 7 ────────────────────────────────────────────────────────────
  {
    id: 'commercial-truck-highway-drivers',
    ncoCode: '8322',
    title: 'Commercial Truck & Highway Drivers',
    ncoDivision: 'Construction, Trades & Logistics',
    workforceLakhs: 180,
    employmentType: 'Casual / Informal',
    urbanSharePct: 40,
    medianPayLpa: 3.2,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 2.2,
    exposure2028: 2.6,
    outlook2027Pct: 6,
    outlook2028Pct: 7,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Pan-Highway India', 'Delhi-NCR', 'Mumbai', 'Chennai'],
    whyImprovedOrNot: {
      headline:
        'Unstructured Indian traffic and wage economics keep autonomous trucking unviable in 2027\u201328\u2014human drivers remain essential.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Indian highway traffic mixes trucks, autos, cattle, and pedestrians\u2014AV sensor stacks cannot cope',
        'Driver wage (\u20b93.2L/yr) vs autonomous truck capex (\u20b91.5Cr+) makes ROI impossible through 2028',
        'AI route optimization and toll/FASTag automation assist logistics but not driving',
      ],
      frictionOrBottleneck:
        'Driver shortage (22% vacancy) persists despite demand; working conditions and highway safety remain poor.',
      taskSplit: { automatedPct: 5, augmentedPct: 15, humanCorePct: 80 },
    },
    pivotSkills2027: [
      'AI route optimization and fleet management apps',
      'FASTag and e-way bill digital compliance',
      'Cold-chain and hazardous material transport certification',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 8 ────────────────────────────────────────────────────────────
  {
    id: 'last-mile-delivery-quick-commerce-riders',
    ncoCode: '9633',
    title: 'Last-Mile Delivery & Quick-Commerce Riders',
    ncoDivision: 'Construction, Trades & Logistics',
    workforceLakhs: 115,
    employmentType: 'Gig / Contract',
    urbanSharePct: 70,
    medianPayLpa: 2.8,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 2.9,
    exposure2028: 3.4,
    outlook2027Pct: 13,
    outlook2028Pct: 15,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Bengaluru', 'Mumbai', 'Delhi-NCR', 'Hyderabad'],
    whyImprovedOrNot: {
      headline:
        'AI optimizes dispatch routing while physical doorstep delivery expands rapidly\u2014quick-commerce boom drives rider demand.',
      isImprovedByAI: false,
      primaryDrivers: [
        'AI dispatch and route optimization improve rider efficiency 20\u201330%',
        'Quick-commerce (Blinkit, Zepto, Instamart) expands 10-minute delivery to Tier-2 cities',
        'Physical navigation of Indian streets, apartment stairs, and cash-on-delivery remains human',
      ],
      frictionOrBottleneck:
        'Gig worker conditions and earnings volatility (\u20b9250\u2013400/day) raise regulatory scrutiny; drone delivery remains niche.',
      taskSplit: { automatedPct: 10, augmentedPct: 25, humanCorePct: 65 },
    },
    pivotSkills2027: [
      'AI dispatch app operation and multi-platform gig management',
      'EV scooter maintenance and battery swapping',
      'Hyperlocal logistics coordination',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 9 ────────────────────────────────────────────────────────────
  {
    id: 'warehouse-port-logistics-operators',
    ncoCode: '9321',
    title: 'Warehouse, Port & Logistics Operators',
    ncoDivision: 'Construction, Trades & Logistics',
    workforceLakhs: 88,
    employmentType: 'Casual / Informal',
    urbanSharePct: 55,
    medianPayLpa: 3.0,
    aiWagePremiumPct: 4,
    educationTier: 'Below Secondary',
    exposure2027: 3.5,
    exposure2028: 4.2,
    outlook2027Pct: 7,
    outlook2028Pct: 8,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Mumbai', 'Delhi-NCR', 'Chennai', 'Kolkata'],
    whyImprovedOrNot: {
      headline:
        'E-commerce volume growth outweighs partial warehouse automation\u2014Indian warehouses remain labor-intensive despite WMS adoption.',
      isImprovedByAI: false,
      primaryDrivers: [
        'E-commerce volume (Flipkart, Amazon, quick-commerce) grows 25%+ YoY, driving warehouse hiring',
        'WMS and AI inventory optimization assist but physical picking, packing, and loading stay manual',
        'Indian warehouse automation (AGVs, sortation) reaches <15% of facilities; labor cost arbitrage persists',
      ],
      frictionOrBottleneck:
        'Seasonal demand spikes (Diwali, sales events) create workforce volatility; contract labor dominates.',
      taskSplit: { automatedPct: 15, augmentedPct: 20, humanCorePct: 65 },
    },
    pivotSkills2027: [
      'WMS and AI inventory management platform operation',
      'Automated sortation and conveyor system supervision',
      'Cold-chain and pharma logistics compliance',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // ─── Division 8 — Retail, Hospitality & Gig Economy ──────────

  // 10 ───────────────────────────────────────────────────────────
  {
    id: 'kirana-micro-retail-shopkeepers',
    ncoCode: '5221',
    title: 'Kirana & Micro-Retail Shopkeepers',
    ncoDivision: 'Retail, Hospitality & Gig Economy',
    workforceLakhs: 490,
    employmentType: 'Self-Employed',
    urbanSharePct: 50,
    medianPayLpa: 3.0,
    aiWagePremiumPct: 5,
    educationTier: 'Below Secondary',
    exposure2027: 3.4,
    exposure2028: 4.1,
    outlook2027Pct: 1,
    outlook2028Pct: 2,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Pan-Urban India', 'Pan-Rural India', 'Tier-2/3 Cities'],
    whyImprovedOrNot: {
      headline:
        'Vernacular AI bookkeeping and inventory tools on UPI/ONDC help kiranas compete with organized retail and quick-commerce.',
      isImprovedByAI: true,
      primaryDrivers: [
        'Vernacular AI billing/inventory apps (BharatPe, KhataBook, OkCredit) digitize 12M+ kirana stores',
        'ONDC integration lets kiranas participate in digital commerce and hyperlocal delivery',
        'UPI adoption (40B+ transactions/yr) makes AI-powered reconciliation accessible to micro-retailers',
      ],
      frictionOrBottleneck:
        'Quick-commerce (10-min delivery) erodes urban kirana margins; rural stores lag in smartphone adoption.',
      taskSplit: { automatedPct: 15, augmentedPct: 35, humanCorePct: 50 },
    },
    pivotSkills2027: [
      'AI billing and inventory app operation (BharatPe / KhataBook)',
      'ONDC seller onboarding and catalog management',
      'WhatsApp Business commerce and customer engagement',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 11 ───────────────────────────────────────────────────────────
  {
    id: 'retail-sales-associates-store-staff',
    ncoCode: '5223',
    title: 'Retail Sales Associates & Store Staff',
    ncoDivision: 'Retail, Hospitality & Gig Economy',
    workforceLakhs: 210,
    employmentType: 'Regular Salaried',
    urbanSharePct: 60,
    medianPayLpa: 2.6,
    aiWagePremiumPct: 3,
    educationTier: 'Below Secondary',
    exposure2027: 3.8,
    exposure2028: 4.5,
    outlook2027Pct: 3,
    outlook2028Pct: 2,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Mumbai', 'Delhi-NCR', 'Bengaluru', 'Tier-2/3 Malls'],
    whyImprovedOrNot: {
      headline:
        'In-person mall and showroom sales remain human-led\u2014AI self-checkout and inventory assist but customer interaction stays physical.',
      isImprovedByAI: false,
      primaryDrivers: [
        'In-store customer assistance, fitting, and product demonstration require human presence',
        'Organized retail expansion (Reliance, Tata, Aditya Birla) sustains floor-staff hiring',
        'AI self-checkout and smart-shelf inventory reduce back-office tasks but not sales-floor roles',
      ],
      frictionOrBottleneck:
        'E-commerce share growth (8\u201310% of retail) gradually compresses physical store expansion; wage stagnation persists.',
      taskSplit: { automatedPct: 10, augmentedPct: 20, humanCorePct: 70 },
    },
    pivotSkills2027: [
      'AI self-checkout and smart-shelf inventory operation',
      'Omnichannel customer engagement (phygital retail)',
      'Specialized product knowledge (electronics / beauty / apparel)',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 12 ───────────────────────────────────────────────────────────
  {
    id: 'hospitality-cooks-food-service-workers',
    ncoCode: '5120',
    title: 'Hospitality, Cooks & Food Service Workers',
    ncoDivision: 'Retail, Hospitality & Gig Economy',
    workforceLakhs: 165,
    employmentType: 'Casual / Informal',
    urbanSharePct: 55,
    medianPayLpa: 2.5,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 1.4,
    exposure2028: 1.7,
    outlook2027Pct: 8,
    outlook2028Pct: 9,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Goa', 'Rajasthan', 'Kerala', 'Pan-Urban India'],
    whyImprovedOrNot: {
      headline:
        'Domestic tourism boom and culinary craft are physically anchored\u2014robotic kitchens remain niche while India\u2019s food service sector expands.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Domestic tourism grows 15%+ YoY; hotel and restaurant hiring surges across heritage circuits',
        'Cooking requires taste judgment, timing, and tactile skill that robots cannot replicate cost-effectively',
        'Food delivery (Zomato, Swiggy) expands kitchen demand; cloud kitchens hire at scale',
      ],
      frictionOrBottleneck:
        'Informal employment and wage stagnation persist; robotic kitchens (Mukunda, Nosh) remain proof-of-concept.',
      taskSplit: { automatedPct: 5, augmentedPct: 10, humanCorePct: 85 },
    },
    pivotSkills2027: [
      'Cloud kitchen operations and food delivery platform management',
      'Food safety and FSSAI digital compliance',
      'Regional cuisine specialization for hospitality tourism',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 13 ───────────────────────────────────────────────────────────
  {
    id: 'domestic-cleaning-security-staff',
    ncoCode: '9112',
    title: 'Domestic, Cleaning & Security Staff',
    ncoDivision: 'Retail, Hospitality & Gig Economy',
    workforceLakhs: 50,
    employmentType: 'Casual / Informal',
    urbanSharePct: 75,
    medianPayLpa: 2.1,
    aiWagePremiumPct: 0,
    educationTier: 'Below Secondary',
    exposure2027: 0.9,
    exposure2028: 1.1,
    outlook2027Pct: 5,
    outlook2028Pct: 5,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Mumbai', 'Delhi-NCR', 'Bengaluru', 'Pan-Urban India'],
    whyImprovedOrNot: {
      headline:
        'Physical presence and household trust keep exposure minimal\u2014domestic work and physical security are among the most AI-proof roles.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Domestic cleaning, cooking, and childcare require physical presence in private households',
        'Physical security guarding requires human presence, judgment, and emergency response',
        'Urban middle-class expansion drives domestic worker demand; trust relationships are non-substitutable',
      ],
      frictionOrBottleneck:
        'Informal employment, low wages, and lack of social security persist; AI surveillance cameras assist but don\u2019t replace guards.',
      taskSplit: { automatedPct: 2, augmentedPct: 5, humanCorePct: 93 },
    },
    pivotSkills2027: [
      'AI surveillance and visitor management system operation',
      'Professional cleaning equipment and eco-friendly practices',
      'Elderly care and child care certification',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // ─── Division 9 — Education, Media & Public Services ─────────

  // 14 ───────────────────────────────────────────────────────────
  {
    id: 'school-teachers-higher-ed-faculty',
    ncoCode: '2310',
    title: 'School Teachers & Higher-Ed Faculty',
    ncoDivision: 'Education, Media & Public Services',
    workforceLakhs: 165,
    employmentType: 'Regular Salaried',
    urbanSharePct: 45,
    medianPayLpa: 5.2,
    aiWagePremiumPct: 8,
    educationTier: 'Undergraduate',
    exposure2027: 5.6,
    exposure2028: 6.2,
    outlook2027Pct: 5,
    outlook2028Pct: 6,
    aiVerdict: 'Improved / Augmented',
    topIndianHubs: ['Delhi-NCR', 'Bengaluru', 'Mumbai', 'Pan-India Schools'],
    whyImprovedOrNot: {
      headline:
        'AI automates lesson prep and vernacular translation, freeing teachers to mentor\u2014NEP 2020 and EdTech adoption expand pedagogical capacity.',
      isImprovedByAI: true,
      primaryDrivers: [
        'AI lesson-planning and vernacular content generation reduce prep time by 30\u201350%',
        'NEP 2020 multi-lingual curriculum creates demand for AI-assisted translation and content creation',
        'Personalized tutoring AI (Khan Academy, BYJU\u2019S) augments classroom instruction; human mentorship remains core',
      ],
      frictionOrBottleneck:
        'Government school teacher vacancies (1M+ unfilled positions) and rural digital divide limit AI tool reach.',
      taskSplit: { automatedPct: 20, augmentedPct: 40, humanCorePct: 40 },
    },
    pivotSkills2027: [
      'AI-augmented lesson planning and content creation',
      'Personalized learning platform curation (adaptive assessments)',
      'Vernacular EdTech content development',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },

  // 15 ───────────────────────────────────────────────────────────
  {
    id: 'digital-marketing-seo-content-writers',
    ncoCode: '2641',
    title: 'Digital Marketing, SEO & Generic Content Writers',
    ncoDivision: 'Education, Media & Public Services',
    workforceLakhs: 35,
    employmentType: 'Regular Salaried',
    urbanSharePct: 80,
    medianPayLpa: 5.0,
    aiWagePremiumPct: 16,
    educationTier: 'Undergraduate',
    exposure2027: 9.2,
    exposure2028: 9.6,
    outlook2027Pct: -10,
    outlook2028Pct: -15,
    aiVerdict: 'Not Improved / Disrupted',
    topIndianHubs: ['Bengaluru', 'Mumbai', 'Delhi-NCR', 'Gurgaon'],
    whyImprovedOrNot: {
      headline:
        'Generative content and AI search summaries commoditize generic SEO and copy\u2014demand shifts to strategic editorial and brand roles.',
      isImprovedByAI: false,
      primaryDrivers: [
        'LLMs produce blog posts, product descriptions, and social copy at 10\u00d7 human speed and near-zero marginal cost',
        'AI search summaries (SGE, Perplexity) reduce organic traffic, compressing SEO content demand',
        'Indic-language content generation by AI displaces vernacular copy writers',
      ],
      frictionOrBottleneck:
        '35L workforce faces structural contraction; pivot to brand strategy, video, or AI content editing requires creative skill upgrade.',
      taskSplit: { automatedPct: 60, augmentedPct: 25, humanCorePct: 15 },
    },
    pivotSkills2027: [
      'AI content strategy and editorial oversight',
      'Video and multimedia content creation',
      'Brand strategy and performance marketing analytics',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NASSCOM', 'PIB AI@Work'],
  },

  // 16 ───────────────────────────────────────────────────────────
  {
    id: 'government-civil-admin-police-personnel',
    ncoCode: '3314',
    title: 'Government, Civil Admin & Police Personnel',
    ncoDivision: 'Education, Media & Public Services',
    workforceLakhs: 140,
    employmentType: 'Regular Salaried',
    urbanSharePct: 45,
    medianPayLpa: 6.5,
    aiWagePremiumPct: 4,
    educationTier: 'Undergraduate',
    exposure2027: 3.6,
    exposure2028: 4.2,
    outlook2027Pct: 2,
    outlook2028Pct: 2,
    aiVerdict: 'Physically Insulated',
    topIndianHubs: ['Pan-India Districts', 'State Capitals', 'Delhi-NCR'],
    whyImprovedOrNot: {
      headline:
        'Statutory authority, public order, and tenure insulate headcount\u2014AI assists e-governance but cannot replace civil service and police roles.',
      isImprovedByAI: false,
      primaryDrivers: [
        'Statutory authority and regulatory discretion are non-delegable to AI under constitutional framework',
        'Public order, policing, and emergency response require human judgment and physical presence',
        'Tenure-based employment (UPSC, SSC) creates structural headcount stability independent of AI adoption',
      ],
      frictionOrBottleneck:
        'E-governance digitization (UMANG, DigiLocker) improves efficiency but doesn\u2019t reduce sanctioned posts.',
      taskSplit: { automatedPct: 10, augmentedPct: 20, humanCorePct: 70 },
    },
    pivotSkills2027: [
      'E-governance platform operation (UMANG / DigiLocker / Parivahan)',
      'AI-assisted public service delivery and grievance management',
      'Digital evidence and cybercrime investigation',
    ],
    sourceTags: ['MoSPI PLFS 2025-26', 'NITI Aayog', 'PIB AI@Work'],
  },
];
