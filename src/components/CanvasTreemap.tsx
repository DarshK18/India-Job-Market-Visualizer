import { useRef, useState, useEffect, useLayoutEffect, useMemo, useCallback } from 'react';
import type { Occupation, Year, ActiveLayer, AreaScale, TileRect, TreemapResult } from '../types';
import { getTileColor, getVerdictColor } from '../lib/colors';
import { formatWorkforceShort, getMetricValue } from '../lib/format';
import { computeTreemap } from '../lib/treemap';
import { sectorAccent } from '../lib/sectorStyle';

interface CanvasTreemapProps {
  occupations: Occupation[];
  activeLayer: ActiveLayer;
  year: Year;
  areaScale: AreaScale;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onSelectDivision?: (id: number) => void;
  onHover: (occ: Occupation | null, e: React.MouseEvent | null) => void;
  compareList?: string[];
  onCompare?: (id: string) => void;
  bgColor?: string;
}

// ── Helpers ──────────────────────────────────────────────────

function hitTest(tiles: TileRect[], x: number, y: number): TileRect | null {
  for (let i = tiles.length - 1; i >= 0; i--) {
    const t = tiles[i];
    if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) return t;
  }
  return null;
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
  return s + '…';
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number, maxLines: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      if (lines.length >= maxLines) return lines;
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines[maxLines - 1] = truncateText(ctx, lines.slice(0, maxLines).join(' ').slice(0, 40), maxW);
    return lines.slice(0, maxLines);
  }
  return lines;
}

// ── Drawing ──────────────────────────────────────────────────

function drawCanvas(
  ctx: CanvasRenderingContext2D,
  layout: TreemapResult,
  activeLayer: ActiveLayer,
  year: Year,
  hoveredId: string | null,
  selectedId: string | null,
  compareList: string[],
  bgColor: string,
) {
  const dpr = window.devicePixelRatio || 1;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width / dpr, height / dpr);

  // Group headers
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  for (const g of layout.groups) {
    if (g.h < 8) continue;
    ctx.save();
    ctx.rect(g.x, g.y, g.w, g.h);
    ctx.clip();
    ctx.fillStyle = sectorAccent(g.id);
    ctx.fillRect(g.x + 3, g.y + 4, 3, Math.min(11, g.h - 4));
    ctx.fillStyle = bgColor === '#0C1523' ? '#D2E0F1' : '#4B5563';
    ctx.font = '600 9px ui-sans-serif, system-ui, sans-serif';
    const maxW = g.w - 12;
    ctx.fillText(truncateText(ctx, g.name.toUpperCase(), maxW - 5), g.x + 10, g.y + 3);
    ctx.restore();
  }

  // Tiles
  for (const tile of layout.tiles) {
    if (tile.w < 1 || tile.h < 1) continue;
    const occ = tile.occupation;
    const color = getTileColor(occ, activeLayer, year);
    const isHovered = occ.id === hoveredId;
    const isSelected = occ.id === selectedId;
    const isCompared = compareList.includes(occ.id);

    // Fill
    ctx.fillStyle = color;
    ctx.fillRect(tile.x, tile.y, tile.w, tile.h);

    // Thin 1px divider
    ctx.strokeStyle = bgColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(tile.x + 0.5, tile.y + 0.5, tile.w - 1, tile.h - 1);

    // Borders
    if (isSelected) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.strokeRect(tile.x + 1, tile.y + 1, tile.w - 2, tile.h - 2);
    } else if (isHovered) {
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 2;
      ctx.strokeRect(tile.x + 1, tile.y + 1, tile.w - 2, tile.h - 2);
    }
    if (isCompared && !isSelected) {
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.strokeRect(tile.x + 1, tile.y + 1, tile.w - 2, tile.h - 2);
    }

    const metric = getMetricValue(occ, activeLayer, year);
    const verdict = year === 2027 ? occ.verdict2027 : occ.verdict2028;
    const vColor = getVerdictColor(verdict);

    // Large tile
    if (tile.w > 140 && tile.h > 70) {
      const pad = 8;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 12px ui-sans-serif, system-ui, sans-serif';
      const titleLines = wrapText(ctx, occ.title, tile.w - pad * 2, 2);
      titleLines.forEach((line, i) => ctx.fillText(line, tile.x + pad, tile.y + pad + i * 14));

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '9px ui-monospace, monospace';
      ctx.fillText(`NCO-${occ.ncoCode}`, tile.x + pad, tile.y + pad + titleLines.length * 14 + 2);

      ctx.textBaseline = 'bottom';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(formatWorkforceShort(occ.workforceCrore), tile.x + pad, tile.y + tile.h - pad);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 13px ui-monospace, monospace';
      ctx.fillText(metric, tile.x + tile.w - pad, tile.y + tile.h - pad);

      // Verdict dot
      ctx.fillStyle = vColor;
      ctx.beginPath();
      ctx.arc(tile.x + tile.w - pad - ctx.measureText(metric).width - 10, tile.y + tile.h - pad - 6, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Medium tile
    else if (tile.w > 80 && tile.h > 44) {
      const pad = 6;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(truncateText(ctx, occ.title, tile.w - pad * 2), tile.x + pad, tile.y + pad);

      ctx.textBaseline = 'bottom';
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '9px ui-monospace, monospace';
      ctx.fillText(formatWorkforceShort(occ.workforceCrore), tile.x + pad, tile.y + tile.h - pad);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.fillText(metric, tile.x + tile.w - pad, tile.y + tile.h - pad);
    }
    // Small tile
    else if (tile.w > 50 && tile.h > 24) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.font = '700 8px ui-monospace, monospace';
      ctx.fillText(metric, tile.x + tile.w / 2, tile.y + tile.h / 2);
    }
  }
}

// ── Component ────────────────────────────────────────────────

export default function CanvasTreemap({
  occupations,
  activeLayer,
  year,
  areaScale,
  selectedId,
  onSelect,
  onSelectDivision,
  onHover,
  compareList = [],
  onCompare,
  bgColor = '#121316',
}: CanvasTreemapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  const hoveredIdRef = useRef<string | null>(null);
  const rafRef = useRef<number | null>(null);
  const layoutRef = useRef<TreemapResult>({ tiles: [], groups: [] });
  const stateRef = useRef({ activeLayer, year, selectedId, compareList });
  const bgColorRef = useRef(bgColor);

  // Resize observer
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(entries => {
      const entry = entries[0];
      setDims({
        width: Math.max(0, entry.contentRect.width),
        height: Math.max(0, entry.contentRect.height),
      });
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const layout = useMemo(
    () => computeTreemap(occupations, dims, areaScale),
    [occupations, dims, areaScale],
  );
  useLayoutEffect(() => {
    stateRef.current = { activeLayer, year, selectedId, compareList };
    bgColorRef.current = bgColor;
    layoutRef.current = layout;
  }, [activeLayer, year, selectedId, compareList, bgColor, layout]);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || layoutRef.current.tiles.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { activeLayer: al, year: yr, selectedId: sid, compareList: cl } = stateRef.current;
    drawCanvas(ctx, layoutRef.current, al, yr, hoveredIdRef.current, sid, cl, bgColorRef.current);
  }, []);

  // DPI-aware canvas setup + redraw on resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dims.width === 0 || dims.height === 0) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(dims.width * dpr);
    canvas.height = Math.floor(dims.height * dpr);
    canvas.style.width = dims.width + 'px';
    canvas.style.height = dims.height + 'px';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }, [dims, redraw]);

  // Redraw on state change
  useEffect(() => {
    redraw();
  }, [redraw, layout, activeLayer, year, selectedId, compareList, bgColor]);

  // Cleanup RAF
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scheduleRedraw = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      redraw();
    });
  }, [redraw]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || layoutRef.current.tiles.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tile = hitTest(layoutRef.current.tiles, x, y);
    const newId = tile?.occupation.id ?? null;

    if (newId !== hoveredIdRef.current) {
      hoveredIdRef.current = newId;
      scheduleRedraw();
    }

    const groupHeader = layoutRef.current.groups.some(g => x >= g.x && x <= g.x + g.w && y >= g.y && y < g.y + 19);
    canvas.style.cursor = tile || (groupHeader && onSelectDivision) ? 'pointer' : 'default';

    if (tile) {
      onHover(tile.occupation, e);
    } else {
      onHover(null, null);
    }
  };

  const handleMouseLeave = () => {
    if (hoveredIdRef.current !== null) {
      hoveredIdRef.current = null;
      scheduleRedraw();
    }
    onHover(null, null);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || layoutRef.current.tiles.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tile = hitTest(layoutRef.current.tiles, x, y);
    if (tile) {
      if (e.shiftKey && onCompare) {
        onCompare(tile.occupation.id);
      } else {
        onSelect(tile.occupation.id);
      }
    } else if (onSelectDivision) {
      const group = layoutRef.current.groups.find(g => x >= g.x && x <= g.x + g.w && y >= g.y && y < g.y + 19);
      if (group) onSelectDivision(group.id);
    }
  };

  if (occupations.length === 0) {
    return (
      <div ref={containerRef} className="h-full w-full flex items-center justify-center" style={{ background: bgColor }}>
        <div className="text-center">
          <p className="text-[#64748B] text-sm">No occupations match your filters.</p>
          <p className="text-[#475569] text-xs mt-1">Adjust sector filter or search query.</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full relative overflow-hidden" style={{ background: bgColor }}>
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="block"
      />
    </div>
  );
}
