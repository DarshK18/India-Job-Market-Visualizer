export type Year = 2027 | 2028;
export type ActiveLayer = 'exposure' | 'verdict' | 'outlook' | 'pay' | 'education';
export type AreaScale = 'total' | 'formal';
export type ViewMode = 'treemap' | 'analytics' | 'simulator' | 'compare' | 'methodology';

export type Verdict = 'Improved' | 'Emerging' | 'Disrupted' | 'Insulated';
export type Formality = 'Informal' | 'Casual' | 'Regular Salaried' | 'Formal White-Collar';
export type EducationLevel = 'Primary' | 'Secondary' | 'Diploma' | 'Graduate' | 'Postgraduate STEM';

export interface TaskBreakdownItem {
  task: string;
  automationRisk: number;
}

export interface Occupation {
  id: string;
  title: string;
  ncoCode: string;
  divisionId: number;
  divisionName: string;
  sector: string;
  workforceCrore: number;
  medianPayLpa: number;
  urbanShare: number;
  ruralShare: number;
  formality: Formality;
  education: EducationLevel;
  aiExposure2027: number;
  aiExposure2028: number;
  hiringOutlook2027: number;
  hiringOutlook2028: number;
  verdict2027: Verdict;
  verdict2028: Verdict;
  tldr: string;
  taskBreakdown?: TaskBreakdownItem[];
  keyDrivers?: string[];
  // ── Rich fields passed through from IndiaOccupation by the converter ──
  aiWagePremiumPct?: number;
  employmentType?: string;
  topIndianHubs?: string[];
  frictionOrBottleneck?: string;
  pivotSkills2027?: string[];
  sourceTags?: string[];
  taskSplit?: { automatedPct: number; augmentedPct: number; humanCorePct: number };
  isImprovedByAI?: boolean;
}

export interface NCODivision {
  id: number;
  name: string;
  shortName: string;
}

export interface TooltipData {
  occupation: Occupation;
  x: number;
  y: number;
}

export interface KpiData {
  totalWorkforce: number;
  urbanShare: number;
  ruralShare: number;
  weightedExposure: number;
  formalUrbanExposure: number;
  improvedEmergingCount: number;
  improvedEmergingWorkforce: number;
  disruptedCount: number;
  disruptedWorkforce: number;
}

export interface TileRect {
  id: string;
  occupation: Occupation;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface GroupRect {
  id: number;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TreemapResult {
  tiles: TileRect[];
  groups: GroupRect[];
}

export interface SimulatorState {
  adoptionRate: number;
  automationInvestment: number;
  reskillingInvestment: number;
}
