// ═══════════════════════════════════════════════════════════════
//  IndiaOccupation — canonical type for the India Jobs Visualizer
//  2027–2028 AI Exposure dataset (48 roles, 6,160 L / 61.60 Cr)
// ═══════════════════════════════════════════════════════════════

/** NCO-2015 aligned sectoral divisions (9). */
export type NcoDivision =
  | 'IT, Software & AI/GCCs'
  | 'BPO, KPO & Clerical Support'
  | 'Finance, Legal & Business Services'
  | 'Manufacturing, Semicon & Energy'
  | 'Healthcare, Pharma & Care'
  | 'Agriculture & Allied Sectors'
  | 'Construction, Trades & Logistics'
  | 'Retail, Hospitality & Gig Economy'
  | 'Education, Media & Public Services'
  | 'Cinema, Music, Arts & Sports';

/** Employment formality / contract type. */
export type EmploymentType =
  | 'Regular Salaried'
  | 'Self-Employed'
  | 'Casual / Informal'
  | 'Gig / Contract';

/** Education tier aligned with MoSPI PLFS categories. */
export type EducationTier =
  | 'Below Secondary'
  | 'ITI / Vocational'
  | 'Undergraduate'
  | 'STEM / Professional PG';

/** AI verdict classification for the role. */
export type AiVerdict =
  | 'Improved / Augmented'
  | 'Emerging / AI-Native'
  | 'Not Improved / Disrupted'
  | 'Physically Insulated';

/** Task-level split: what % of the role is automated, augmented, or human-core. */
export interface TaskSplit {
  automatedPct: number;
  augmentedPct: number;
  humanCorePct: number;
}

/** Structured explanation of why AI improves or does not improve the role. */
export interface WhyImprovedOrNot {
  headline: string;
  isImprovedByAI: boolean;
  primaryDrivers: string[];
  frictionOrBottleneck: string;
  taskSplit: TaskSplit;
}

/** Canonical occupation record for the India 2027–2028 dataset. */
export interface IndiaOccupation {
  /** Unique slug identifier. */
  id: string;
  /** 4-digit NCO-2015 occupation code. */
  ncoCode: string;
  /** Human-readable occupation title. */
  title: string;
  /** Sectoral division (one of 9). */
  ncoDivision: NcoDivision;
  /** Workforce size in Lakhs (100 L = 1 Cr). */
  workforceLakhs: number;
  /** Employment formality / contract type. */
  employmentType: EmploymentType;
  /** Urban workforce share (0–100). */
  urbanSharePct: number;
  /** Median annual compensation in ₹ Lakhs Per Annum. */
  medianPayLpa: number;
  /** AI-driven wage premium/discount percentage (positive = AI pays more). */
  aiWagePremiumPct: number;
  /** Education tier required for the role. */
  educationTier: EducationTier;
  /** AI exposure score for 2027 (0–10). */
  exposure2027: number;
  /** AI exposure score for 2028 (0–10). */
  exposure2028: number;
  /** Hiring outlook for 2027 (% change). */
  outlook2027Pct: number;
  /** Hiring outlook for 2028 (% change). */
  outlook2028Pct: number;
  /** AI verdict classification. */
  aiVerdict: AiVerdict;
  /** Top Indian city/state hubs for this role. */
  topIndianHubs: string[];
  /** Structured explanation of AI impact. */
  whyImprovedOrNot: WhyImprovedOrNot;
  /** Reskilling / pivot skills recommended for 2027 transition. */
  pivotSkills2027: string[];
  /** Data source tags (e.g., 'PLFS-2026', 'NASSCOM', 'Naukri'). */
  sourceTags: string[];
}
