import type { Occupation, NCODivision, Verdict, Formality, EducationLevel } from '../types';
import type { IndiaOccupation } from '../types/occupation';
import { DIV1_IT_OCCUPATIONS } from './div1It';
import { DIV23_BPO_FIN_OCCUPATIONS } from './div23BpoFin';
import { DIV45_MFG_HEALTH_OCCUPATIONS } from './div45MfgHealth';
import { DIV69_CORE_OCCUPATIONS } from './div69Core';
import { hydrateCompactRoles } from './hydrateOccupations';
import { SHARD_URBAN_80 } from './shardUrban80';
import { SHARD_CORE_80 } from './shardCore80';
import { SHARD_ENTERTAINMENT_20 } from './shardEntertainment20';

// ═══════════════════════════════════════════════════════════════
//  DIVISION SCHEME — 9 India-specific sectoral divisions
// ═══════════════════════════════════════════════════════════════

export const ncoDivisions: NCODivision[] = [
  { id: 1, name: 'IT, Software & AI/GCCs', shortName: 'IT & AI/GCCs' },
  { id: 2, name: 'BPO, KPO & Clerical Support', shortName: 'BPO & KPO' },
  { id: 3, name: 'Finance, Legal & Business Services', shortName: 'Finance & Legal' },
  { id: 4, name: 'Manufacturing, Semicon & Energy', shortName: 'Manufacturing' },
  { id: 5, name: 'Healthcare, Pharma & Care', shortName: 'Healthcare' },
  { id: 6, name: 'Agriculture & Allied Sectors', shortName: 'Agriculture' },
  { id: 7, name: 'Construction, Trades & Logistics', shortName: 'Construction & Logistics' },
  { id: 8, name: 'Retail, Hospitality & Gig Economy', shortName: 'Retail & Gig' },
  { id: 9, name: 'Education, Media & Public Services', shortName: 'Education & Public' },
  { id: 10, name: 'Cinema, Music, Arts & Sports', shortName: 'Cinema & Sports' },
];

export const sectorFilters: { id: string; label: string }[] = [
  { id: 'all', label: 'All 10 Divisions' },
  { id: 'IT, Software & AI/GCCs', label: 'IT, Software & AI/GCCs' },
  { id: 'BPO, KPO & Clerical Support', label: 'BPO, KPO & Clerical Support' },
  { id: 'Finance, Legal & Business Services', label: 'Finance, Legal & Business Services' },
  { id: 'Manufacturing, Semicon & Energy', label: 'Manufacturing, Semicon & Energy' },
  { id: 'Healthcare, Pharma & Care', label: 'Healthcare, Pharma & Care' },
  { id: 'Agriculture & Allied Sectors', label: 'Agriculture & Allied Sectors' },
  { id: 'Construction, Trades & Logistics', label: 'Construction, Trades & Logistics' },
  { id: 'Retail, Hospitality & Gig Economy', label: 'Retail, Hospitality & Gig Economy' },
  { id: 'Education, Media & Public Services', label: 'Education, Media & Public Services' },
  { id: 'Cinema, Music, Arts & Sports', label: 'Cinema, Music, Arts & Sports' },
];

// ═══════════════════════════════════════════════════════════════
//  CONVERTER — IndiaOccupation (rich schema) → Occupation (UI schema)
// ═══════════════════════════════════════════════════════════════

const DIVISION_MAP: Record<string, { id: number; name: string }> = {
  'IT, Software & AI/GCCs': { id: 1, name: 'IT, Software & AI/GCCs' },
  'BPO, KPO & Clerical Support': { id: 2, name: 'BPO, KPO & Clerical Support' },
  'Finance, Legal & Business Services': { id: 3, name: 'Finance, Legal & Business Services' },
  'Manufacturing, Semicon & Energy': { id: 4, name: 'Manufacturing, Semicon & Energy' },
  'Healthcare, Pharma & Care': { id: 5, name: 'Healthcare, Pharma & Care' },
  'Agriculture & Allied Sectors': { id: 6, name: 'Agriculture & Allied Sectors' },
  'Construction, Trades & Logistics': { id: 7, name: 'Construction, Trades & Logistics' },
  'Retail, Hospitality & Gig Economy': { id: 8, name: 'Retail, Hospitality & Gig Economy' },
  'Education, Media & Public Services': { id: 9, name: 'Education, Media & Public Services' },
  'Cinema, Music, Arts & Sports': { id: 10, name: 'Cinema, Music, Arts & Sports' },
};

const VERDICT_MAP: Record<string, Verdict> = {
  'Improved / Augmented': 'Improved',
  'Emerging / AI-Native': 'Emerging',
  'Not Improved / Disrupted': 'Disrupted',
  'Physically Insulated': 'Insulated',
};

const FORMALITY_MAP: Record<string, Formality> = {
  'Regular Salaried': 'Regular Salaried',
  'Self-Employed': 'Informal',
  'Casual / Informal': 'Casual',
  'Gig / Contract': 'Casual',
};

const EDUCATION_MAP: Record<string, EducationLevel> = {
  'Below Secondary': 'Primary',
  'ITI / Vocational': 'Diploma',
  'Undergraduate': 'Graduate',
  'STEM / Professional PG': 'Postgraduate STEM',
};

function toOccupation(io: IndiaOccupation): Occupation {
  const div = DIVISION_MAP[io.ncoDivision] ?? { id: 0, name: io.ncoDivision };
  const verdict = VERDICT_MAP[io.aiVerdict] ?? 'Insulated';
  const formality = FORMALITY_MAP[io.employmentType] ?? 'Casual';
  const education = EDUCATION_MAP[io.educationTier] ?? 'Graduate';
  const urban = io.urbanSharePct / 100;
  const ts = io.whyImprovedOrNot.taskSplit;

  return {
    id: io.id,
    title: io.title,
    ncoCode: io.ncoCode,
    divisionId: div.id,
    divisionName: div.name,
    sector: div.name,
    workforceCrore: io.workforceLakhs / 100,
    medianPayLpa: io.medianPayLpa,
    urbanShare: urban,
    ruralShare: 1 - urban,
    formality,
    education,
    aiExposure2027: io.exposure2027,
    aiExposure2028: io.exposure2028,
    hiringOutlook2027: io.outlook2027Pct,
    hiringOutlook2028: io.outlook2028Pct,
    verdict2027: verdict,
    verdict2028: verdict,
    tldr: io.whyImprovedOrNot.headline,
    taskBreakdown: [
      { task: 'Automatable tasks', automationRisk: ts.automatedPct / 10 },
      { task: 'AI-augmented tasks', automationRisk: ts.augmentedPct / 10 },
      { task: 'Human-core tasks', automationRisk: ts.humanCorePct / 10 },
    ],
    keyDrivers: io.whyImprovedOrNot.primaryDrivers,
    // Rich fields passed through from IndiaOccupation
    aiWagePremiumPct: io.aiWagePremiumPct,
    employmentType: io.employmentType,
    topIndianHubs: io.topIndianHubs,
    frictionOrBottleneck: io.whyImprovedOrNot.frictionOrBottleneck,
    pivotSkills2027: io.pivotSkills2027,
    sourceTags: io.sourceTags,
    taskSplit: ts,
    isImprovedByAI: io.whyImprovedOrNot.isImprovedByAI,
  };
}

// ═══════════════════════════════════════════════════════════════
//  FULL DATASET — 180 roles · 64.33 Cr (6,433 L) total workforce
//  Shard 1 (80 urban: IT, BPO, Finance, Healthcare, Education)
//  + Shard 2 (80 core: Manufacturing, Agriculture, Construction, Retail)
//  + Shard 3 (20 entertainment: Cinema, Music, Arts, Sports)
//  Normalized to exactly 6,433 Lakhs per MoSPI PLFS 2025–Oct 2026
// ═══════════════════════════════════════════════════════════════

// Rich override map from earlier 48-role dataset
const RICH_OVERRIDES = new Map<string, IndiaOccupation>();
for (const o of [
  ...DIV1_IT_OCCUPATIONS,
  ...DIV23_BPO_FIN_OCCUPATIONS,
  ...DIV45_MFG_HEALTH_OCCUPATIONS,
  ...DIV69_CORE_OCCUPATIONS,
]) {
  RICH_OVERRIDES.set(o.id, o);
}

// Hydrate all 160 compact shard roles (Shard 1 urban + Shard 2 core)
const HYDRATED_ALL = hydrateCompactRoles([...SHARD_URBAN_80, ...SHARD_CORE_80, ...SHARD_ENTERTAINMENT_20]);

// Merge rich long-form rationales from earlier dataset where IDs match
const MERGED_INDIA: IndiaOccupation[] = HYDRATED_ALL.map(hydrated => {
  const rich = RICH_OVERRIDES.get(hydrated.id);
  if (rich) {
    return {
      ...hydrated,
      whyImprovedOrNot: rich.whyImprovedOrNot,
      pivotSkills2027: rich.pivotSkills2027,
      sourceTags: rich.sourceTags,
      topIndianHubs: rich.topIndianHubs,
      aiWagePremiumPct: rich.aiWagePremiumPct,
    };
  }
  return hydrated;
});

// Normalize workforce to exactly 6,433 Lakhs (64.33 Cr)
const TARGET_WORKFORCE_LAKHS = 6433;
const RAW_TOTAL = MERGED_INDIA.reduce((s, o) => s + o.workforceLakhs, 0);
const SCALE_FACTOR = TARGET_WORKFORCE_LAKHS / RAW_TOTAL;
let _wfAccum = 0;
const NORMALIZED_INDIA: IndiaOccupation[] = MERGED_INDIA.map((o, i) => {
  if (i === MERGED_INDIA.length - 1) {
    return { ...o, workforceLakhs: TARGET_WORKFORCE_LAKHS - _wfAccum };
  }
  const scaled = Math.round(o.workforceLakhs * SCALE_FACTOR * 10) / 10;
  _wfAccum += scaled;
  return { ...o, workforceLakhs: scaled };
});

// Runtime normalization assertion
if (typeof window !== 'undefined') {
  const _total = NORMALIZED_INDIA.reduce((s, o) => s + o.workforceLakhs, 0);
  if (Math.abs(_total - TARGET_WORKFORCE_LAKHS) > 0.1) {
    console.warn(`[indiaOccupations] Workforce total ${_total.toFixed(1)}L ≠ target ${TARGET_WORKFORCE_LAKHS}L`);
  }
}

export const INDIA_OCCUPATIONS: Occupation[] = NORMALIZED_INDIA.map(toOccupation);

// Backward-compatible alias
export const occupations = INDIA_OCCUPATIONS;
