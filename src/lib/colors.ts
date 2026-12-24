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

// Layer 1: AI Exposure (0–10) — blue, green and gold
const exposureStops: ColorStop[] = [
  { stop: 0, color: '#194B89' },
  { stop: 2, color: '#146C91' },
  { stop: 3, color: '#08776E' },
  { stop: 4, color: '#247D55' },
  { stop: 5, color: '#397C43' },
  { stop: 6, color: '#647A24' },
  { stop: 7, color: '#786A10' },
  { stop: 8, color: '#856510' },
  { stop: 9, color: '#8D650B' },
  { stop: 10, color: '#93680A' },
];

export function getExposureColor(score: number): string {
  return piecewiseScale(exposureStops, score);
}

export const exposureStopsExport = exposureStops;

// Layer 2: AI Verdict — categorical semantic palette
const verdictColors: Record<Verdict, string> = {
  Improved: '#08776E',
  Emerging: '#245FA8',
  Disrupted: '#BE123C',
  Insulated: '#247D55',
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
  { stop: 1.5, color: '#194B89' },
  { stop: 2.5, color: '#205B91' },
  { stop: 4, color: '#146C91' },
  { stop: 6, color: '#08776E' },
  { stop: 9, color: '#247D55' },
  { stop: 13, color: '#397C43' },
  { stop: 18, color: '#647A24' },
  { stop: 24, color: '#786A10' },
  { stop: 30, color: '#856510' },
  { stop: 38, color: '#93680A' },
];

export function getPayColor(lpa: number): string {
  return piecewiseScale(payStops, lpa);
}

export const payStopsExport = payStops;

// Layer 5: Education & Formality — categorical
const formalityColors: Record<Formality, string> = {
  Informal: '#856510',
  Casual: '#397C43',
  'Regular Salaried': '#194B89',
  'Formal White-Collar': '#08776E',
};

export function getFormalityColor(formality: Formality): string {
  return formalityColors[formality];
}

export const formalityLegendItems: { label: string; color: string }[] = [
  { label: 'Informal · Primary', color: formalityColors.Informal },
  { label: 'Casual · Secondary', color: formalityColors.Casual },
  { label: 'Regular Salaried · Graduate', color: formalityColors['Regular Salaried'] },
  { label: 'Formal White-Collar · STEM PG', color: formalityColors['Formal White-Collar'] },
];

export const verdictLegendItems: { label: string; color: string }[] = [
  { label: 'Improved / Augmented', color: verdictColors.Improved },
  { label: 'Emerging / AI-Native', color: verdictColors.Emerging },
  { label: 'Not Improved / Disrupted', color: verdictColors.Disrupted },
  { label: 'Physically Insulated', color: verdictColors.Insulated },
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
