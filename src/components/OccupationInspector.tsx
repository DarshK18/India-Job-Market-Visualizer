import { useEffect } from 'react';
import {
  X, TrendingUp, TrendingDown, Sparkles, Shield, MapPin, GraduationCap,
  AlertTriangle, CheckCircle2, FileText, Plus, Check, ArrowRight, Zap,
  ChevronRight, ArrowLeft,
} from 'lucide-react';
import type { Occupation, Year, Verdict } from '../types';
import { INDIA_OCCUPATIONS } from '../data/indiaOccupations';
import { getVerdictColor, getOutlookColor, getExposureColor } from '../lib/colors';
import { formatWorkforce, formatPay, formatPercent, getVerdictPill } from '../lib/format';
import ExecutiveBrief from './ExecutiveBrief';

interface Props {
  occupation: Occupation | null;
  allOccupations: Occupation[];
  year: Year;
  compareList: string[];
  onCompare: (id: string) => void;
  onClose: () => void;
  onDeselect: () => void;
  onSelect: (id: string) => void;
  onOutlookFilter: (min: number, max: number) => void;
  onClearOutlookFilter: () => void;
  activeOutlookRange: { min: number; max: number } | null;
}

const TOTAL_INDIA = INDIA_OCCUPATIONS.reduce((s, o) => s + o.workforceCrore, 0);

function verdictIcon(verdict: Verdict, color: string) {
  switch (verdict) {
    case 'Improved': return <TrendingUp size={16} style={{ color }} />;
    case 'Emerging': return <Sparkles size={16} style={{ color }} />;
    case 'Disrupted': return <TrendingDown size={16} style={{ color }} />;
    case 'Insulated': return <Shield size={16} style={{ color }} />;
  }
}

// ═══════════════════════════════════════════════════════════════
//  SELECTED STATE — Occupation Deep-Dive
// ═══════════════════════════════════════════════════════════════

function SelectedState({
  occupation, year, compareList, onCompare, onDeselect,
}: {
  occupation: Occupation;
  year: Year;
  compareList: string[];
  onCompare: (id: string) => void;
  onDeselect: () => void;
}) {
  const verdict = year === 2027 ? occupation.verdict2027 : occupation.verdict2028;
  const exp2027 = occupation.aiExposure2027;
  const exp2028 = occupation.aiExposure2028;
  const outlook2027 = occupation.hiringOutlook2027;
  const outlook2028 = occupation.hiringOutlook2028;
  const vColor = getVerdictColor(verdict);
  const isCompared = compareList.includes(occupation.id);
  const isImproved = occupation.isImprovedByAI ?? false;

  const ts = occupation.taskSplit ?? {
    automatedPct: occupation.taskBreakdown?.[0] ? occupation.taskBreakdown[0].automationRisk * 10 : 0,
    augmentedPct: occupation.taskBreakdown?.[1] ? occupation.taskBreakdown[1].automationRisk * 10 : 0,
    humanCorePct: occupation.taskBreakdown?.[2] ? occupation.taskBreakdown[2].automationRisk * 10 : 100,
  };

  const hubs = occupation.topIndianHubs ?? [];
  const skills = occupation.pivotSkills2027 ?? [];
  const sources = occupation.sourceTags ?? [];
  const friction = occupation.frictionOrBottleneck ?? '';
  const drivers = occupation.keyDrivers ?? [];
  const wagePremium = occupation.aiWagePremiumPct ?? 0;
  const employmentType = occupation.employmentType ?? occupation.formality;

  const sectionTitle = isImproved
    ? 'Why AI Improves This Role (2027\u201328)'
    : verdict === 'Disrupted'
    ? 'Why AI Does NOT Improve This Role (2027\u201328)'
    : 'Why This Role Stays Insulated';

  const indiaPct = TOTAL_INDIA > 0 ? (occupation.workforceCrore / TOTAL_INDIA) * 100 : 0;
  const urbanPct = Math.round(occupation.urbanShare * 100);

  return (
    <div className="px-4 py-3 space-y-4">
      {/* Back to Overview */}
      <button
        onClick={onDeselect}
        className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] hover:text-[#F1F5F9] transition-colors -ml-1"
      >
        <ArrowLeft size={13} />
        Back to Overview
      </button>
      {/* Header */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#1E2738] bg-[#0F1520] text-[#94A3B8]">
          NCO {occupation.ncoCode}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full border border-[#1E2738] bg-[#0F1520] text-[#94A3B8]">
          {employmentType}
        </span>
        <div className="flex-1" />
        <button
          onClick={() => onCompare(occupation.id)}
          className={`flex items-center gap-1 px-2 py-1 rounded text-[10px] font-medium transition-colors ${
            isCompared
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
              : 'bg-[#1E2738] text-[#94A3B8] border border-[#1E2738] hover:bg-[#2A3548]'
          }`}
        >
          {isCompared ? <Check size={12} /> : <Plus size={12} />}
          {isCompared ? 'Compared' : 'Compare'}
        </button>
        <button
          onClick={onDeselect}
          className="text-[#64748B] hover:text-[#F1F5F9] transition-colors p-1 rounded hover:bg-[#1E2738]"
        >
          <X size={14} />
        </button>
      </div>

      {/* Title */}
      <div>
        <h3 className="text-base font-bold text-[#F1F5F9] leading-tight">{occupation.title}</h3>
        <p className="text-[10px] text-[#64748B] mt-0.5">{occupation.divisionName}</p>
      </div>

      {/* Verdict Hero Banner */}
      <div className="rounded-lg p-3 border" style={{ background: vColor + '14', borderColor: vColor + '44' }}>
        <div className="flex items-center gap-2">
          {verdictIcon(verdict, vColor)}
          <span className="text-[11px] font-bold tracking-wide" style={{ color: vColor }}>
            {getVerdictPill(verdict)}
          </span>
        </div>
        <p className="text-[12px] text-[#CBD5E1] mt-1.5 leading-relaxed">{occupation.tldr}</p>
      </div>

      {/* 2×2 Metric Grid */}
      <div className="grid grid-cols-2 gap-2">
        {/* Workforce */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2.5">
          <div className="text-[9px] uppercase tracking-wider text-[#64748B]">Workforce</div>
          <div className="text-base font-mono tabular-nums font-bold text-[#F1F5F9] mt-0.5">
            {formatWorkforce(occupation.workforceCrore)}
          </div>
          <div className="text-[9px] text-[#64748B] mt-0.5">
            {indiaPct.toFixed(2)}% of India · {urbanPct}% Urban
          </div>
        </div>
        {/* Median Pay */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2.5">
          <div className="text-[9px] uppercase tracking-wider text-[#64748B]">Median Pay</div>
          <div className="text-base font-mono tabular-nums font-bold text-[#F1F5F9] mt-0.5">
            {formatPay(occupation.medianPayLpa)}
          </div>
          {wagePremium > 0 ? (
            <div className="text-[9px] mt-0.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-medium">
              +{wagePremium}% AI Premium
            </div>
          ) : (
            <div className="text-[9px] text-[#64748B] mt-0.5">No AI premium</div>
          )}
        </div>
        {/* AI Exposure Shift */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2.5">
          <div className="text-[9px] uppercase tracking-wider text-[#64748B]">AI Exposure</div>
          <div className="text-sm font-mono tabular-nums font-bold text-[#F1F5F9] mt-0.5">
            {exp2027.toFixed(1)} <span className="text-[#64748B]">→</span> {exp2028.toFixed(1)}
            <span className="text-[10px] text-[#64748B]">/10</span>
          </div>
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex-1 h-1 bg-[#1E2738] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${exp2027 * 10}%`, background: getExposureColor(exp2027), opacity: 0.5 }} />
            </div>
            <ArrowRight size={10} className="text-[#64748B] shrink-0" />
            <div className="flex-1 h-1 bg-[#1E2738] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${exp2028 * 10}%`, background: getExposureColor(exp2028) }} />
            </div>
          </div>
        </div>
        {/* Hiring Outlook */}
        <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-2.5">
          <div className="text-[9px] uppercase tracking-wider text-[#64748B]">Hiring Outlook</div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-sm font-mono tabular-nums font-bold" style={{ color: getOutlookColor(outlook2027) }}>
              {formatPercent(outlook2027)}
            </span>
            <span className="text-[10px] text-[#64748B]">→</span>
            <span className="text-sm font-mono tabular-nums font-bold" style={{ color: getOutlookColor(outlook2028) }}>
              {formatPercent(outlook2028)}
            </span>
          </div>
          <div className="text-[9px] text-[#64748B] mt-0.5">2027 → 2028</div>
        </div>
      </div>

      {/* Task Composition Bar */}
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#64748B] mb-2">Task Composition</div>
        <div className="flex h-4 rounded overflow-hidden bg-[#1E2738]">
          {[
            { pct: ts.automatedPct, color: '#DC2626', label: 'Auto' },
            { pct: ts.augmentedPct, color: '#0891B2', label: 'Aug' },
            { pct: ts.humanCorePct, color: '#15803D', label: 'Human' },
          ].map((seg, i) => (
            <div
              key={i}
              className="flex items-center justify-center transition-all"
              style={{ width: `${seg.pct}%`, background: seg.color }}
              title={`${seg.label}: ${seg.pct}%`}
            >
              {seg.pct >= 15 && <span className="text-[8px] font-bold text-white">{seg.pct}%</span>}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm" style={{ background: '#DC2626' }} />
            <span className="text-[9px] text-[#94A3B8]">Automated by AI ({ts.automatedPct}%)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm" style={{ background: '#0891B2' }} />
            <span className="text-[9px] text-[#94A3B8]">AI-Augmented ({ts.augmentedPct}%)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm" style={{ background: '#15803D' }} />
            <span className="text-[9px] text-[#94A3B8]">Human-Core ({ts.humanCorePct}%)</span>
          </div>
        </div>
      </div>

      {/* Causal Deep-Dive Card */}
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#64748B] mb-2">{sectionTitle}</div>
        <div className="space-y-1.5">
          {drivers.map((driver, i) => {
            const DIcon = isImproved ? CheckCircle2 : verdict === 'Disrupted' ? AlertTriangle : Shield;
            const dColor = isImproved ? '#0891B2' : verdict === 'Disrupted' ? '#BE123C' : '#15803D';
            return (
              <div key={i} className="flex items-start gap-2">
                <DIcon size={13} className="mt-0.5 shrink-0" style={{ color: dColor }} />
                <span className="text-[11px] text-[#CBD5E1] leading-relaxed">{driver}</span>
              </div>
            );
          })}
        </div>
        {friction && (
          <div className="mt-2.5 rounded-lg border border-amber-500/25 bg-amber-500/[0.07] p-2.5">
            <div className="flex items-center gap-1.5 mb-1">
              <AlertTriangle size={12} className="text-amber-400" />
              <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider">
                India-Specific Friction / Accelerator
              </span>
            </div>
            <p className="text-[11px] text-[#CBD5E1] leading-relaxed">{friction}</p>
          </div>
        )}
      </div>

      {/* Geographic Footprint */}
      {hubs.length > 0 && (
        <div>
          <div className="text-[10px] uppercase tracking-wider text-[#64748B] mb-2 flex items-center gap-1">
            <MapPin size={11} /> Key Indian Hubs
          </div>
          <div className="flex flex-wrap gap-1.5">
            {hubs.map(hub => (
              <span key={hub} className="text-[10px] px-2 py-0.5 rounded-full bg-[#1E2738] text-[#94A3B8] border border-[#2A3548]">
                {hub}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Upskilling Roadmap */}
      {skills.length > 0 && (
        <div>
          <div className="text-[10px] uppercase tracking-wider text-[#64748B] mb-2 flex items-center gap-1">
            <GraduationCap size={11} /> 2027–28 Survival / Pivot Skills
          </div>
          <div className="space-y-1.5">
            {skills.map((skill, i) => (
              <div key={i} className="flex items-start gap-2 px-2.5 py-1.5 rounded-lg border border-[#1E2738] bg-[#0F1520]">
                <Zap size={12} className="mt-0.5 shrink-0 text-amber-400" />
                <span className="text-[11px] text-[#CBD5E1]">{skill}</span>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-[#64748B] mt-1.5">
            Aligned with IndiaAI · FutureSkills Prime · Skill India
          </p>
        </div>
      )}

      {/* Source Provenance */}
      {sources.length > 0 && (
        <div className="pt-2 border-t border-[#1E2738]">
          <div className="text-[9px] uppercase tracking-wider text-[#475569] mb-1.5 flex items-center gap-1">
            <FileText size={10} /> Sources
          </div>
          <div className="flex flex-wrap gap-1">
            {sources.map(src => (
              <span key={src} className="text-[9px] px-1.5 py-0.5 rounded bg-[#0F1520] text-[#475569] border border-[#1E2738]">
                {src}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function OccupationInspector({
  occupation, allOccupations, year, compareList, onCompare, onClose, onDeselect, onSelect,
  onOutlookFilter, onClearOutlookFilter, activeOutlookRange,
}: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (occupation) onDeselect();
        else onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [occupation, onClose, onDeselect]);

  const verdict = occupation
    ? (year === 2027 ? occupation.verdict2027 : occupation.verdict2028)
    : null;

  return (
    <div className="flex flex-col h-full bg-[#111622]">
      {/* Panel header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1E2738] shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-1 h-4 rounded-full shrink-0"
            style={{ background: verdict ? getVerdictColor(verdict) : '#475569' }}
          />
          <h2 className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider truncate">
            {occupation ? 'Occupation Deep-Dive' : 'Executive Brief'}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-[#64748B] hover:text-[#F1F5F9] transition-colors p-1 rounded hover:bg-[#1E2738] shrink-0"
          title="Close panel"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {occupation ? (
          <SelectedState
            occupation={occupation}
            year={year}
            compareList={compareList}
            onCompare={onCompare}
            onDeselect={onDeselect}
          />
        ) : (
          <ExecutiveBrief
            occupations={allOccupations}
            year={year}
            onSelect={onSelect}
            onOutlookFilter={onOutlookFilter}
            onClearOutlookFilter={onClearOutlookFilter}
            activeOutlookRange={activeOutlookRange}
          />
        )}
      </div>
    </div>
  );
}
