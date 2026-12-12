import { BarChart3, SlidersHorizontal, GitCompareArrows, BookOpen, Download, HelpCircle, Target } from 'lucide-react';
import type { Year, ViewMode } from '../types';

interface HeaderProps {
  year: Year;
  setYear: (y: Year) => void;
  compareCount: number;
  viewMode: ViewMode;
  onViewChange: (v: ViewMode) => void;
  onExport: () => void;
  onGuideOpen: () => void;
  onCareerCheck: () => void;
}

export default function Header({ year, setYear, compareCount, viewMode, onViewChange, onExport, onGuideOpen, onCareerCheck }: HeaderProps) {
  const actionBtn = (label: string, icon: React.ReactNode, onClick: () => void, active: boolean) => (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors border ${
        active
          ? 'bg-[#1E2738] text-[#F1F5F9] border-[#334155]'
          : 'bg-transparent text-[#94A3B8] border-[#1E2738] hover:bg-[#111622] hover:text-[#F1F5F9]'
      }`}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );

  return (
    <header className="h-14 flex items-center justify-between px-4 bg-[#0B0E14] border-b border-[#1E2738] shrink-0 z-40">
      {/* Left: monogram + title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded bg-[#1E2738] border border-[#334155] flex items-center justify-center shrink-0">
          <span className="font-mono text-[11px] font-bold text-[#F1F5F9] tracking-tight">IN</span>
        </div>
        <div className="min-w-0">
          <h1 className="text-sm font-semibold text-[#F1F5F9] leading-tight truncate">India Jobs Visualizer</h1>
          <p className="text-[10px] text-[#64748B] leading-tight truncate">
            147.7 Cr Pop · 64.3 Cr Workforce · PLFS Oct 2026 · Parliament AI Report Dec 2026
          </p>
        </div>
      </div>

      {/* Center: year toggle */}
      <div className="flex items-center bg-[#111622] rounded-lg p-0.5 border border-[#1E2738] shrink-0">
        <button
          onClick={() => setYear(2027)}
          className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all ${
            year === 2027
              ? 'bg-[#1E2738] text-[#F1F5F9] shadow-sm'
              : 'text-[#64748B] hover:text-[#94A3B8]'
          }`}
        >
          2027 Forecast
        </button>
        <button
          onClick={() => setYear(2028)}
          className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all ${
            year === 2028
              ? 'bg-[#1E2738] text-[#F1F5F9] shadow-sm'
              : 'text-[#64748B] hover:text-[#94A3B8]'
          }`}
        >
          2028 Forecast
        </button>
      </div>

      {/* Right: action buttons */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={onCareerCheck}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors"
        >
          <Target size={13} />
          <span className="hidden lg:inline">Check My Role</span>
        </button>
        <button
          onClick={onGuideOpen}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-transparent text-[#94A3B8] border border-[#1E2738] hover:bg-[#111622] hover:text-[#F1F5F9] transition-colors"
        >
          <HelpCircle size={13} />
          <span className="hidden lg:inline">Guide</span>
        </button>
        {actionBtn('Analytics', <BarChart3 size={13} />, () => onViewChange('analytics'), viewMode === 'analytics')}
        {actionBtn('Simulator', <SlidersHorizontal size={13} />, () => onViewChange('simulator'), viewMode === 'simulator')}
        {actionBtn(`Compare (${compareCount})`, <GitCompareArrows size={13} />, () => onViewChange('compare'), viewMode === 'compare')}
        {actionBtn('Methodology', <BookOpen size={13} />, () => onViewChange('methodology'), viewMode === 'methodology')}
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-transparent text-[#94A3B8] border border-[#1E2738] hover:bg-[#111622] hover:text-[#F1F5F9] transition-colors"
        >
          <Download size={13} />
          <span className="hidden lg:inline">Export prompt.md</span>
        </button>
      </div>
    </header>
  );
}
