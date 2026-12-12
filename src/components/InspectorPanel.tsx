import { ChevronRight } from 'lucide-react';
import type { Occupation, Year } from '../types';
import ExecutiveSummary from './ExecutiveSummary';
import OccupationDetail from './OccupationDetail';

interface InspectorPanelProps {
  occupation: Occupation | null;
  allOccupations: Occupation[];
  year: Year;
  compareList: string[];
  onCompare: (id: string) => void;
  onClose: () => void;
}

export default function InspectorPanel({
  occupation,
  allOccupations,
  year,
  compareList,
  onCompare,
  onClose,
}: InspectorPanelProps) {
  return (
    <div className="w-[420px] shrink-0 border-l border-[#1E2738] bg-[#111622] flex flex-col">
      {/* Panel header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1E2738] shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-1 h-4 rounded-full bg-[#475569]" />
          <h2 className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">
            {occupation ? 'Occupation Deep-Dive' : 'Executive Summary'}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-[#64748B] hover:text-[#F1F5F9] transition-colors p-1 rounded hover:bg-[#1E2738]"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto">
        {occupation ? (
          <OccupationDetail
            occupation={occupation}
            year={year}
            compareList={compareList}
            onCompare={onCompare}
          />
        ) : (
          <ExecutiveSummary occupations={allOccupations} year={year} />
        )}
      </div>
    </div>
  );
}
