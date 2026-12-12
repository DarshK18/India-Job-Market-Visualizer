import type { Occupation, Verdict, Year, ActiveLayer, Formality } from '../types';

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function lerpColor(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  return rgbToHex(ar + (br - ar) * t, ag + (bg - ag) * t, ab + (bb - ab) * t);
}

interface ColorStop {
  stop: number;
  color: string;
}

function piecewiseScale(stops: ColorStop[], value: number): string {
  if (value <= stops[0].stop) return stops[0].color;
  if (value >= stops[stops.length - 1].stop) return stops[stops.length - 1].color;
  for (let i = 0; i < stops.length - 1; i++) {
    if (value >= stops[i].stop && value <= stops[i + 1].stop) {
      const t = (value - stops[i].stop) / (stops[i + 1].stop - stops[i].stop);
      return lerpColor(stops[i].color, stops[i + 1].color, t);
    }
  }
  return stops[stops.length - 1].color;
}

// Layer 1: AI Exposure (0–10) — perceptually uniform diverging scale
const exposureStops: ColorStop[] = [
  { stop: 0, color: '#14532D' },
  { stop: 2, color: '#15803D' },
  { stop: 3, color: '#0F766E' },
  { stop: 4, color: '#4D7C0F' },
  { stop: 5, color: '#A16207' },
  { stop: 6, color: '#CA8A04' },
  { stop: 7, color: '#C2410C' },
  { stop: 8, color: '#EA580C' },
  { stop: 9, color: '#B91C1C' },
  { stop: 10, color: '#DC2626' },
];

export function getExposureColor(score: number): string {
  return piecewiseScale(exposureStops, score);
}

export const exposureStopsExport = exposureStops;

// Layer 2: AI Verdict — categorical semantic palette
const verdictColors: Record<Verdict, string> = {
  Improved: '#0891B2',
  Emerging: '#4F46E5',
  Disrupted: '#BE123C',
  Insulated: '#15803D',
};

export function getVerdictColor(verdict: Verdict): string {
  return verdictColors[verdict];
}

export const verdictLabels: Record<Verdict, string> = {
  Improved: 'Improved / Augmented',
  Emerging: 'Emerging / AI-Native',
  Disrupted: 'Not Improved / Disrupted',
  Insulated: 'Physically Insulated',
};

// Layer 3: Hiring Outlook (–15% to +45%) — red → slate → emerald
const outlookStops: ColorStop[] = [
  { stop: -15, color: '#DC2626' },
  { stop: -8, color: '#B91C1C' },
  { stop: -3, color: '#9F1239' },
  { stop: 0, color: '#475569' },
  { stop: 5, color: '#0F766E' },
  { stop: 15, color: '#15803D' },
  { stop: 30, color: '#166534' },
  { stop: 45, color: '#14532D' },
];

export function getOutlookColor(percent: number): string {
  return piecewiseScale(outlookStops, percent);
}

export const outlookStopsExport = outlookStops;

// Layer 4: Median Pay (₹ LPA) — sequential slate-blue → warm gold, log-scaled
const payStops: ColorStop[] = [
  { stop: 1.5, color: '#1E293B' },
  { stop: 2.5, color: '#334155' },
  { stop: 4, color: '#475569' },
  { stop: 6, color: '#64748B' },
  { stop: 9, color: '#7C6F3F' },
  { stop: 13, color: '#A16207' },
  { stop: 18, color: '#CA8A04' },
  { stop: 24, color: '#D97706' },
  { stop: 30, color: '#EA580C' },
  { stop: 38, color: '#F59E0B' },
];

export function getPayColor(lpa: number): string {
  return piecewiseScale(payStops, lpa);
}

export const payStopsExport = payStops;

// Layer 5: Education & Formality — categorical
const formalityColors: Record<Formality, string> = {
  Informal: '#78350F',
  Casual: '#92400E',
  'Regular Salaried': '#1E40AF',
  'Formal White-Collar': '#4F46E5',
};

export function getFormalityColor(formality: Formality): string {
  return formalityColors[formality];
}

export const formalityLegendItems: { label: string; color: string }[] = [
  { label: 'Informal · Primary', color: '#78350F' },
  { label: 'Casual · Secondary', color: '#92400E' },
  { label: 'Regular Salaried · Graduate', color: '#1E40AF' },
  { label: 'Formal White-Collar · STEM PG', color: '#4F46E5' },
];

export const verdictLegendItems: { label: string; color: string }[] = [
  { label: 'Improved / Augmented', color: '#0891B2' },
  { label: 'Emerging / AI-Native', color: '#4F46E5' },
  { label: 'Not Improved / Disrupted', color: '#BE123C' },
  { label: 'Physically Insulated', color: '#15803D' },
];

// Master tile color dispatcher
export function getTileColor(occupation: Occupation, layer: ActiveLayer, year: Year): string {
  switch (layer) {
    case 'exposure':
      return getExposureColor(year === 2027 ? occupation.aiExposure2027 : occupation.aiExposure2028);
    case 'verdict':
      return getVerdictColor(year === 2027 ? occupation.verdict2027 : occupation.verdict2028);
    case 'outlook':
      return getOutlookColor(year === 2027 ? occupation.hiringOutlook2027 : occupation.hiringOutlook2028);
    case 'pay':
      return getPayColor(occupation.medianPayLpa);
    case 'education':
      return getFormalityColor(occupation.formality);
  }
}
