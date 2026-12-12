import type { Occupation, Year, KpiData } from '../types';
import { computeKpisFromMetrics } from '../utils/metrics';

/** Delegates to src/utils/metrics for backward-compatible KPI computation. */
export function computeKpis(occupations: Occupation[], year: Year): KpiData {
  return computeKpisFromMetrics(occupations, year);
}
