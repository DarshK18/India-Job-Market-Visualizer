import type { Occupation, Year, KpiData, Verdict } from '../types';
import type { IndiaOccupation, AiVerdict } from '../types/occupation';

/**
 * Aggregate workforce across a set of occupations (in Crore).
 */
export function getTotalWorkforce(occupations: Occupation[]): number {
  return occupations.reduce((sum, o) => sum + o.workforceCrore, 0);
}

/**
 * Employment-weighted AI exposure score (0–10) for the given set.
 */
export function getWeightedExposure(occupations: Occupation[], year: Year): number {
  const total = getTotalWorkforce(occupations);
  if (total === 0) return 0;
  return occupations.reduce(
    (sum, o) => sum + (year === 2027 ? o.aiExposure2027 : o.aiExposure2028) * o.workforceCrore,
    0,
  ) / total;
}

/**
 * AI exposure for formal / regular-salaried (urban white-collar) subset only.
 * Highlights India's "dual-speed economy" — formal urban exposure vs aggregate.
 */
export function getFormalUrbanExposure(occupations: Occupation[], year: Year): number {
  const formal = occupations.filter(
    o => o.formality === 'Formal White-Collar' || o.formality === 'Regular Salaried',
  );
  const total = getTotalWorkforce(formal);
  if (total === 0) return 0;
  return formal.reduce(
    (sum, o) => sum + (year === 2027 ? o.aiExposure2027 : o.aiExposure2028) * o.workforceCrore,
    0,
  ) / total;
}

/**
 * Workforce-weighted urban share (0–1).
 */
export function getUrbanShare(occupations: Occupation[]): number {
  const total = getTotalWorkforce(occupations);
  if (total === 0) return 0;
  return occupations.reduce((sum, o) => sum + o.urbanShare * o.workforceCrore, 0) / total;
}

export interface VerdictStats {
  improved: Occupation[];
  emerging: Occupation[];
  disrupted: Occupation[];
  insulated: Occupation[];
}

/**
 * Partition occupations by their verdict for the given year.
 */
export function getVerdictStats(occupations: Occupation[], year: Year): VerdictStats {
  const v = (o: Occupation): Verdict => (year === 2027 ? o.verdict2027 : o.verdict2028);
  return {
    improved: occupations.filter(o => v(o) === 'Improved'),
    emerging: occupations.filter(o => v(o) === 'Emerging'),
    disrupted: occupations.filter(o => v(o) === 'Disrupted'),
    insulated: occupations.filter(o => v(o) === 'Insulated'),
  };
}

/**
 * Full KPI bundle for the Macro KPI Strip.
 */
export function computeKpisFromMetrics(occupations: Occupation[], year: Year): KpiData {
  if (occupations.length === 0) {
    return {
      totalWorkforce: 0, urbanShare: 0, ruralShare: 0,
      weightedExposure: 0, formalUrbanExposure: 0,
      improvedEmergingCount: 0, improvedEmergingWorkforce: 0,
      disruptedCount: 0, disruptedWorkforce: 0,
    };
  }
  const totalWorkforce = getTotalWorkforce(occupations);
  const urbanShare = getUrbanShare(occupations);
  const stats = getVerdictStats(occupations, year);
  const ie = [...stats.improved, ...stats.emerging];

  return {
    totalWorkforce,
    urbanShare,
    ruralShare: 1 - urbanShare,
    weightedExposure: getWeightedExposure(occupations, year),
    formalUrbanExposure: getFormalUrbanExposure(occupations, year),
    improvedEmergingCount: ie.length,
    improvedEmergingWorkforce: getTotalWorkforce(ie),
    disruptedCount: stats.disrupted.length,
    disruptedWorkforce: getTotalWorkforce(stats.disrupted),
  };
}

export const geoFilterConfigs: { id: string; label: string; hubs: string[] | null }[] = [
  { id: 'all', label: 'All India (64.33 Cr)', hubs: null },
  { id: 'bengaluru', label: 'Bengaluru / Tech South', hubs: ['Bengaluru'] },
  { id: 'hyd-chennai', label: 'Hyderabad & Chennai', hubs: ['Hyderabad', 'Chennai'] },
  { id: 'pune-mumbai', label: 'Pune & Mumbai MMR', hubs: ['Pune', 'Mumbai'] },
  { id: 'delhi-ncr', label: 'Delhi NCR / Noida', hubs: ['Delhi-NCR', 'Noida'] },
  { id: 'tier23', label: 'Tier-2/3 Manufacturing & MSMEs', hubs: ['Tier-2', 'Tier-3', 'Indore'] },
  { id: 'rural', label: 'Pan-India Rural & Agri', hubs: ['Rural'] },
];

/**
 * Filter occupations by sector, geography, formality lens, and free-text search.
 * Search matches title, NCO code, division name, or sector.
 */
export function filterOccupations(
  occupations: Occupation[],
  sector: string,
  query: string,
  geoFilter: string = 'all',
  formalityLens: string = 'all',
): Occupation[] {
  return occupations.filter(o => {
    if (sector !== 'all' && o.sector !== sector) return false;
    if (query) {
      const q = query.toLowerCase();
      if (!(
        o.title.toLowerCase().includes(q) ||
        o.ncoCode.includes(q) ||
        o.divisionName.toLowerCase().includes(q) ||
        o.sector.toLowerCase().includes(q)
      )) return false;
    }
    if (geoFilter !== 'all') {
      const geoConfig = geoFilterConfigs.find(g => g.id === geoFilter);
      if (geoConfig?.hubs) {
        const hubs = o.topIndianHubs ?? [];
        const matches = hubs.some(h => geoConfig.hubs!.some(kw => h.toLowerCase().includes(kw.toLowerCase())));
        if (!matches) return false;
      }
    }
    if (formalityLens !== 'all') {
      const et = o.employmentType ?? '';
      if (formalityLens === 'formal' && et !== 'Regular Salaried') return false;
      if (formalityLens === 'msme' && et !== 'Self-Employed') return false;
      if (formalityLens === 'informal' && et !== 'Casual / Informal' && et !== 'Gig / Contract') return false;
    }
    return true;
  });
}

export interface DivisionSummary {
  id: number;
  name: string;
  workforce: number;
  count: number;
  avgExposure: number;
}

/**
 * Per-division aggregate summary for analytics views.
 */
export function getDivisionSummaries(occupations: Occupation[], year: Year): DivisionSummary[] {
  const map = new Map<number, DivisionSummary>();
  for (const o of occupations) {
    const existing = map.get(o.divisionId) ?? {
      id: o.divisionId, name: o.divisionName, workforce: 0, count: 0, avgExposure: 0,
    };
    const w = o.workforceCrore;
    const exp = year === 2027 ? o.aiExposure2027 : o.aiExposure2028;
    existing.avgExposure = (existing.avgExposure * existing.workforce + exp * w) / (existing.workforce + w);
    existing.workforce += w;
    existing.count += 1;
    map.set(o.divisionId, existing);
  }
  return Array.from(map.values()).sort((a, b) => b.workforce - a.workforce);
}

// ═══════════════════════════════════════════════════════════════
//  Pure helpers for IndiaOccupation (new canonical type)
// ═══════════════════════════════════════════════════════════════

/**
 * Employment-weighted AI exposure score (0–10) for IndiaOccupation roles.
 * Weighting uses workforceLakhs so agriculture & physical trades correctly
 * dominate the aggregate, mirroring India's actual employment cushion.
 */
export function computeWeightedExposure(
  roles: IndiaOccupation[],
  year: 2027 | 2028,
): number {
  const total = roles.reduce((s, r) => s + r.workforceLakhs, 0);
  if (total === 0) return 0;
  return (
    roles.reduce(
      (s, r) => s + (year === 2027 ? r.exposure2027 : r.exposure2028) * r.workforceLakhs,
      0,
    ) / total
  );
}

export interface VerdictBreakdownEntry {
  verdict: AiVerdict;
  totalLakhs: number;
  sharePct: number;
  roleCount: number;
}

/**
 * Breakdown of workforce by AI verdict: total Lakhs, % share, and role count
 * for each of the four verdict categories.
 */
export function computeVerdictBreakdown(
  roles: IndiaOccupation[],
): VerdictBreakdownEntry[] {
  const totalLakhs = roles.reduce((s, r) => s + r.workforceLakhs, 0);
  const verdicts: AiVerdict[] = [
    'Improved / Augmented',
    'Emerging / AI-Native',
    'Not Improved / Disrupted',
    'Physically Insulated',
  ];
  return verdicts.map(v => {
    const subset = roles.filter(r => r.aiVerdict === v);
    const vLakhs = subset.reduce((s, r) => s + r.workforceLakhs, 0);
    return {
      verdict: v,
      totalLakhs: vLakhs,
      sharePct: totalLakhs > 0 ? (vLakhs / totalLakhs) * 100 : 0,
      roleCount: subset.length,
    };
  });
}

/**
 * Area value for treemap sizing.
 * - 'linear': raw workforceLakhs (true proportional area)
 * - 'balanced': Math.pow(workforceLakhs, 0.42) — compresses dynamic range
 *   so small formal/urban sectors remain inspectable alongside agriculture.
 */
export function normalizeArea(
  role: IndiaOccupation,
  scaleMode: 'linear' | 'balanced',
): number {
  if (scaleMode === 'linear') return role.workforceLakhs;
  return Math.pow(role.workforceLakhs, 0.42);
}

/**
 * Format a workforce figure (in Lakhs) as an Indian-style string.
 * - >= 100 L → "X.XX Cr" (e.g., 1540 → "15.40 Cr")
 * - <  100 L → "X.X L"  (e.g., 42   → "42.0 L")
 */
export function formatIndianWorkforce(lakhs: number): string {
  if (lakhs >= 100) {
    return `${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `${lakhs.toFixed(1)} L`;
}
