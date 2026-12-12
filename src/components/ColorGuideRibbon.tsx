import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { ActiveLayer } from '../types';

interface Props {
  activeLayer: ActiveLayer;
}

function getSwatches(layer: ActiveLayer): { color: string; label: string }[] {
  switch (layer) {
    case 'exposure':
      return [
        { color: '#14532D', label: '0–2 Insulated' },
        { color: '#15803D', label: '2–4 Low' },
        { color: '#A16207', label: '5–6 Mixed' },
        { color: '#C2410C', label: '7–8 High' },
        { color: '#DC2626', label: '9–10 Heavy' },
      ];
    case 'verdict':
      return [
        { color: '#0891B2', label: 'Improved' },
        { color: '#4F46E5', label: 'Emerging' },
        { color: '#BE123C', label: 'Disrupted' },
        { color: '#15803D', label: 'Insulated' },
      ];
    case 'outlook':
      return [
        { color: '#DC2626', label: 'Contracting' },
        { color: '#475569', label: 'Flat' },
        { color: '#15803D', label: 'Growing' },
        { color: '#14532D', label: 'Booming' },
      ];
    case 'pay':
      return [
        { color: '#1E293B', label: '< ₹3L' },
        { color: '#475569', label: '₹3–8L' },
        { color: '#7C6F3F', label: '₹8–18L' },
        { color: '#EA580C', label: '₹18–30L' },
        { color: '#F59E0B', label: '> ₹30L' },
      ];
    case 'education':
      return [
        { color: '#78350F', label: 'Informal' },
        { color: '#92400E', label: 'Casual' },
        { color: '#1E40AF', label: 'Regular' },
        { color: '#4F46E5', label: 'White-Collar' },
      ];
  }
}

export default function ColorGuideRibbon({ activeLayer }: Props) {
  const [expanded, setExpanded] = useState(true);
  const swatches = getSwatches(activeLayer);

  return (
    <div className="border-b border-[#1E2738] bg-[#0B0E14] shrink-0">
      {/* Header row */}
      <div className="flex items-center justify-between px-3 py-1">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider hover:text-[#F1F5F9] transition-colors"
        >
          {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          How to Read This Map
        </button>
        {!expanded && (
          <div className="flex items-center gap-2 text-[9px] text-[#475569]">
            <span>Area = Employment</span>
            <span className="text-[#1E2738]">·</span>
            <span>Click = Deep Dive</span>
            <span className="text-[#1E2738]">·</span>
            <span>Shift+Click = Compare</span>
          </div>
        )}
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="px-3 pb-2 space-y-1.5">
          {/* Area + Color swatches */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[9px] text-[#64748B] shrink-0">
              <strong className="text-[#94A3B8]">Area</strong> = Employment (L/Cr)
            </span>
            <span className="text-[#1E2738] text-[9px]">·</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[9px] text-[#64748B]">
                <strong className="text-[#94A3B8]">Color</strong>:
              </span>
              {swatches.map((s, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div
                    className="w-2.5 h-2.5 rounded-sm border border-[#334155]"
                    style={{ background: s.color }}
                  />
                  <span className="text-[9px] text-[#94A3B8]">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick controls strip */}
          <div className="flex items-center gap-2 flex-wrap text-[9px] text-[#475569]">
            <span>Click = Deep Dive</span>
            <span className="text-[#1E2738]">·</span>
            <span>Shift+Click = Compare (up to 3)</span>
            <span className="text-[#1E2738]">·</span>
            <span>Drag Divider = Resize 60/40 Panels</span>
            <span className="text-[#1E2738]">·</span>
            <span>Toggle Linear/Balanced = Zoom Urban Roles</span>
          </div>
        </div>
      )}
    </div>
  );
}
