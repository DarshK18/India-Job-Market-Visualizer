import { Search, RotateCcw, X } from 'lucide-react';
import type { ActiveLayer, AreaScale } from '../types';
import { sectorFilters } from '../data/indiaOccupations';
import { geoFilterConfigs } from '../utils/metrics';

interface ToolbarProps {
  activeLayer: ActiveLayer;
  setActiveLayer: (l: ActiveLayer) => void;
  areaScale: AreaScale;
  setAreaScale: (s: AreaScale) => void;
  sectorFilter: string;
  setSectorFilter: (s: string) => void;
  searchQuery: string;
  setSearchQuery: (s: string) => void;
  onReset: () => void;
  geoFilter: string;
  setGeoFilter: (g: string) => void;
  formalityLens: string;
  setFormalityLens: (f: string) => void;
}

const layerTabs: { id: ActiveLayer; label: string }[] = [
  { id: 'exposure', label: 'AI Exposure' },
  { id: 'verdict', label: 'AI Verdict' },
  { id: 'outlook', label: 'Hiring Outlook' },
  { id: 'pay', label: 'Median Pay ₹ LPA' },
  { id: 'education', label: 'Education & Formality' },
];

const formalityLensOptions: { id: string; label: string }[] = [
  { id: 'all', label: 'All Workers' },
  { id: 'formal', label: 'Formal / EPFO' },
  { id: 'msme', label: 'MSME / QBUSE' },
  { id: 'informal', label: 'Informal / e-Shram' },
];

export default function Toolbar({
  activeLayer,
  setActiveLayer,
  areaScale,
  setAreaScale,
  sectorFilter,
  setSectorFilter,
  searchQuery,
  setSearchQuery,
  onReset,
  geoFilter,
  setGeoFilter,
  formalityLens,
  setFormalityLens,
}: ToolbarProps) {
  const anyFilterActive = sectorFilter !== 'all' || searchQuery !== '' || geoFilter !== 'all' || formalityLens !== 'all';

  return (
    <div className="px-4 py-2 bg-[#0B0E14] border-b border-[#1E2738] gap-3 flex-wrap shrink-0 space-y-2">
      {/* Row 1: layer tabs + area scale + formality pills */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-0.5 bg-[#111622] rounded-lg p-0.5 border border-[#1E2738]">
          {layerTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveLayer(tab.id)}
              className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all whitespace-nowrap ${
                activeLayer === tab.id
                  ? 'bg-[#1E2738] text-[#F1F5F9]'
                  : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Area scale toggle */}
        <div className="flex items-center bg-[#111622] rounded-lg p-0.5 border border-[#1E2738]">
          <button
            onClick={() => setAreaScale('total')}
            className={`px-2.5 py-1.5 rounded-md text-[10px] font-medium transition-all whitespace-nowrap ${
              areaScale === 'total'
                ? 'bg-[#1E2738] text-[#F1F5F9]'
                : 'text-[#64748B] hover:text-[#94A3B8]'
            }`}
          >
            Scale: Total Workforce (64.33 Cr)
          </button>
          <button
            onClick={() => setAreaScale('formal')}
            className={`px-2.5 py-1.5 rounded-md text-[10px] font-medium transition-all whitespace-nowrap ${
              areaScale === 'formal'
                ? 'bg-[#1E2738] text-[#F1F5F9]'
                : 'text-[#64748B] hover:text-[#94A3B8]'
            }`}
          >
            Scale: Formal & Urban Focus
          </button>
        </div>

        {/* Formality lens pills */}
        <div className="flex items-center bg-[#111622] rounded-lg p-0.5 border border-[#1E2738]">
          {formalityLensOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => setFormalityLens(opt.id)}
              className={`px-2 py-1.5 rounded-md text-[9px] font-medium transition-all whitespace-nowrap ${
                formalityLens === opt.id
                  ? 'bg-[#1E2738] text-[#F1F5F9]'
                  : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
              title={
                opt.id === 'all' ? 'All Workers (64.3 Cr)' :
                opt.id === 'formal' ? 'Formal Salaried / EPFO' :
                opt.id === 'msme' ? 'MSME / Self-Employed (QBUSE)' :
                'Informal & Gig (e-Shram)'
              }
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Reset pill */}
        {anyFilterActive && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[10px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-colors whitespace-nowrap"
          >
            <RotateCcw size={12} />
            Reset View
          </button>
        )}
      </div>

      {/* Row 2: sector filter + geo filter + search + active geo chip */}
      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={sectorFilter}
          onChange={e => setSectorFilter(e.target.value)}
          className="text-[11px] py-1.5 bg-[#111622] text-[#F1F5F9] border border-[#1E2738] rounded-md px-2"
        >
          {sectorFilters.map(s => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>

        <select
          value={geoFilter}
          onChange={e => setGeoFilter(e.target.value)}
          className="text-[11px] py-1.5 bg-[#111622] text-[#F1F5F9] border border-[#1E2738] rounded-md px-2"
        >
          {geoFilterConfigs.map(g => (
            <option key={g.id} value={g.id}>{g.label}</option>
          ))}
        </select>

        {/* Active geo filter chip */}
        {geoFilter !== 'all' && (
          <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-medium">
            {geoFilterConfigs.find(g => g.id === geoFilter)?.label}
            <button onClick={() => setGeoFilter('all')} className="hover:text-[#F1F5F9] ml-0.5 transition-colors">
              <X size={11} />
            </button>
          </div>
        )}

        <div className="relative flex-1 min-w-[200px] max-w-[320px]">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input
            id="occupation-search"
            type="text"
            placeholder="Search 160 Indian occupations or NCO code..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-[#111622] text-[#F1F5F9] placeholder:text-[#475569] border border-[#1E2738] rounded-md pl-8 pr-8 py-1.5 text-[11px] focus:outline-none focus:border-[#334155] transition-colors"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[8px] text-[#475569] border border-[#1E2738] rounded px-1 pointer-events-none font-mono">/</kbd>
        </div>
      </div>
    </div>
  );
}
