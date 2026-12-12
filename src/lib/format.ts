import type { Occupation, ActiveLayer, Year, Verdict } from '../types';

export function formatWorkforce(crore: number): string {
  if (crore >= 1) {
    return `${crore.toFixed(2)} Cr`;
  }
  const lakh = crore * 100;
  if (lakh >= 1) {
    return `${Math.round(lakh)} Lakh`;
  }
  return `${Math.round(lakh * 1000).toLocaleString('en-IN')}`;
}

export function formatWorkforceShort(crore: number): string {
  if (crore >= 1) {
    return `${crore.toFixed(1)}Cr`;
  }
  const lakh = crore * 100;
  return `${Math.round(lakh)}L`;
}

export function formatPay(lpa: number): string {
  return `₹${lpa.toFixed(1)} LPA`;
}

export function formatPayShort(lpa: number): string {
  return `₹${lpa.toFixed(1)}L`;
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value}%`;
}

export function getMetricValue(occupation: Occupation, layer: ActiveLayer, year: Year): string {
  switch (layer) {
    case 'exposure':
      return `${(year === 2027 ? occupation.aiExposure2027 : occupation.aiExposure2028).toFixed(1)}/10`;
    case 'verdict':
      return (year === 2027 ? occupation.verdict2027 : occupation.verdict2028) as string;
    case 'outlook':
      return formatPercent(year === 2027 ? occupation.hiringOutlook2027 : occupation.hiringOutlook2028);
    case 'pay':
      return formatPayShort(occupation.medianPayLpa);
    case 'education':
      return occupation.formality;
  }
}

export function getVerdictShort(verdict: Verdict): string {
  switch (verdict) {
    case 'Improved': return 'IMPROVED';
    case 'Emerging': return 'EMERGING';
    case 'Disrupted': return 'DISRUPTED';
    case 'Insulated': return 'INSULATED';
  }
}

export function getVerdictPill(verdict: Verdict): string {
  switch (verdict) {
    case 'Improved': return 'IMPROVED BY AI';
    case 'Emerging': return 'AI-NATIVE EMERGING';
    case 'Disrupted': return 'DISRUPTED';
    case 'Insulated': return 'PHYSICALLY INSULATED';
  }
}
