import { useRef, useState, useEffect, useMemo } from 'react';
import type { Occupation, Year, ActiveLayer, AreaScale } from '../types';
import { getTileColor, getVerdictColor } from '../lib/colors';
import { formatWorkforceShort, getMetricValue, formatPayShort, formatPercent } from '../lib/format';
import { computeTreemap } from '../lib/treemap';

interface TreemapProps {
  occupations: Occupation[];
  activeLayer: ActiveLayer;
  year: Year;
  areaScale: AreaScale;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onHover: (occ: Occupation | null, e: React.MouseEvent | null) => void;
}

export default function Treemap({
  occupations,
  activeLayer,
  year,
  areaScale,
  selectedId,
  onSelect,
  onHover,
}: TreemapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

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
    [occupations, dims, areaScale]
  );

  if (occupations.length === 0) {
    return (
      <div ref={containerRef} className="flex-1 flex items-center justify-center bg-[#0B0E14]">
        <div className="text-center">
          <p className="text-[#64748B] text-sm">No occupations match your filters.</p>
          <p className="text-[#475569] text-xs mt-1">Adjust sector filter or search query.</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="flex-1 relative overflow-hidden bg-[#0B0E14]">
      {/* Group headers */}
      {layout.groups.map(group => (
        <div
          key={group.id}
          className="absolute pointer-events-none z-20"
          style={{
            left: group.x + 6,
            top: group.y + 3,
            width: Math.max(0, group.w - 12),
          }}
        >
          <span className="text-[9px] font-semibold uppercase tracking-wider text-[#64748B] truncate block">
            {group.name}
          </span>
        </div>
      ))}

      {/* Tiles */}
      {layout.tiles.map(tile => {
        const color = getTileColor(tile.occupation, activeLayer, year);
        const isSelected = tile.occupation.id === selectedId;
        const verdict = year === 2027 ? tile.occupation.verdict2027 : tile.occupation.verdict2028;
        const isLarge = tile.w > 140 && tile.h > 70;
        const isMedium = !isLarge && tile.w > 80 && tile.h > 44;
        const metric = getMetricValue(tile.occupation, activeLayer, year);

        return (
          <div
            key={tile.id}
            className={`treemap-tile absolute cursor-pointer overflow-hidden ${isSelected ? 'selected' : ''}`}
            style={{
              left: tile.x,
              top: tile.y,
              width: tile.w,
              height: tile.h,
              backgroundColor: color,
              zIndex: isSelected ? 15 : 1,
            }}
            onMouseEnter={e => onHover(tile.occupation, e)}
            onMouseMove={e => onHover(tile.occupation, e)}
            onMouseLeave={() => onHover(null, null)}
            onClick={() => onSelect(tile.occupation.id)}
          >
            <div className="tile-border absolute inset-0" />

            {/* Large tile content */}
            {isLarge && (
              <div className="relative h-full p-2 flex flex-col justify-between pointer-events-none">
                <div>
                  <div className="text-[12px] font-semibold text-white leading-tight line-clamp-2">
                    {tile.occupation.title}
                  </div>
                  <div className="font-mono text-[9px] text-white/50 mt-0.5">
                    NCO-{tile.occupation.ncoCode}
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-white/70 tabular-nums">
                      {formatWorkforceShort(tile.occupation.workforceCrore)}
                    </div>
                    <div className="font-mono text-[9px] text-white/40 tabular-nums">
                      {formatPayShort(tile.occupation.medianPayLpa)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[13px] font-bold text-white tabular-nums">
                      {metric}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0 border border-white/30"
                      style={{ backgroundColor: getVerdictColor(verdict) }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Medium tile content */}
            {isMedium && (
              <div className="relative h-full p-1.5 flex flex-col justify-between pointer-events-none">
                <div className="text-[10px] font-semibold text-white leading-tight truncate">
                  {tile.occupation.title}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-white/60 tabular-nums">
                    {formatWorkforceShort(tile.occupation.workforceCrore)}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-white tabular-nums">
                    {metric}
                  </span>
                </div>
              </div>
            )}

            {/* Small tile: just color, info on hover */}
            {!isLarge && !isMedium && (
              <div className="relative h-full pointer-events-none">
                {tile.w > 50 && tile.h > 24 && (
                  <div className="absolute bottom-0.5 left-1 right-1">
                    <span className="font-mono text-[8px] font-bold text-white/80 tabular-nums truncate block">
                      {activeLayer === 'exposure' && metric}
                      {activeLayer === 'outlook' && formatPercent(year === 2027 ? tile.occupation.hiringOutlook2027 : tile.occupation.hiringOutlook2028)}
                      {activeLayer === 'pay' && formatPayShort(tile.occupation.medianPayLpa)}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
