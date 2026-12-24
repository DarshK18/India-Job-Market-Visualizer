const accents = [
  '#60a5fa', '#38bdf8', '#a78bfa', '#fbbf24', '#34d399',
  '#84cc16', '#fb923c', '#2dd4bf', '#818cf8', '#e879b9',
];

export function sectorAccent(divisionId: number) {
  return accents[divisionId - 1] ?? '#60a5fa';
}
