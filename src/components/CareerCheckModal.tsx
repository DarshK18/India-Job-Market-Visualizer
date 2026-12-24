import { useState, useEffect, useRef, useMemo } from 'react';
import {
  X, Search, ArrowLeft, ArrowRight, Target,
  TrendingUp, TrendingDown, Shield, Sparkles, CheckCircle2,
} from 'lucide-react';
import type { Occupation } from '../types';

interface Props {
  open: boolean;
  onClose: () => void;
  occupations: Occupation[];
  onLocate: (id: string) => void;
}

type Experience = 'fresher' | 'mid' | 'senior';
type LocationTier = 'metro' | 'tier2' | 'rural';
type Fluency = 'none' | 'copilot' | 'builder';

// ── Computation ──────────────────────────────────────────────
function computeReadout(
  occ: Occupation,
  experience: Experience,
  location: LocationTier,
  fluency: Fluency,
  allOccs: Occupation[],
) {
  const isDigitalSector = occ.divisionId <= 3; // IT, BPO, Finance

  // Seniority modifier
  let seniorityMod = 0;
  if (experience === 'fresher') seniorityMod = isDigitalSector ? 1.2 : 0.5;
  else if (experience === 'senior') seniorityMod = isDigitalSector ? -1.0 : -0.3;

  // Location modifier
  let locationMod = 0;
  if (location === 'metro') locationMod = 0.2;
  else if (location === 'rural') locationMod = -0.3;

  // Fluency modifier
  let fluencyMod = 0;
  let wagePremiumUnlocked = false;
  if (fluency === 'none') fluencyMod = 0.3;
  else if (fluency === 'copilot') fluencyMod = -0.2;
  else if (fluency === 'builder') { fluencyMod = -0.5; wagePremiumUnlocked = true; }

  const totalMod = seniorityMod + locationMod + fluencyMod;
  const adjusted2027 = Math.max(0, Math.min(10, occ.aiExposure2027 + totalMod));
  const adjusted2028 = Math.max(0, Math.min(10, occ.aiExposure2028 + totalMod));

  // Personal verdict
  let personalVerdict: string;
  if (adjusted2028 >= 7 && occ.verdict2028 === 'Disrupted') personalVerdict = 'Pressured';
  else if (adjusted2028 < 4) personalVerdict = 'Insulated';
  else if (occ.verdict2028 === 'Improved' && fluency === 'builder') personalVerdict = 'Augmented';
  else if (occ.verdict2028 === 'Improved') personalVerdict = 'Improved';
  else if (occ.verdict2028 === 'Emerging') personalVerdict = 'Emerging';
  else if (occ.verdict2028 === 'Disrupted') personalVerdict = 'Pressured';
  else personalVerdict = occ.verdict2028;

  // 2-line reason
  const parts: string[] = [];
  if (isDigitalSector && experience === 'fresher')
    parts.push('Fresher pyramids in digital sectors are compressing as AI absorbs entry-level coding, testing, and support tasks');
  else if (isDigitalSector && experience === 'senior')
    parts.push('Senior experience shifts you toward AI-augmented oversight and architecture roles with lower displacement risk');
  else if (experience === 'fresher')
    parts.push('Entry-level roles face moderate AI task absorption, but physical and contextual tasks remain protected');
  else if (experience === 'senior')
    parts.push('Senior domain judgment is hard for AI to replicate, reducing your displacement risk');

  if (fluency === 'builder')
    parts.push('building AI workflows unlocks your wage premium upside and positions you as an AI multiplier');
  else if (fluency === 'none')
    parts.push('no AI fluency yet increases vulnerability — start with daily copilot usage');
  else if (fluency === 'copilot')
    parts.push('daily copilot usage provides partial insulation; building skills will unlock full upside');

  if (location === 'metro')
    parts.push('metro AI hubs see faster adoption but also concentrate AI-adjacent job creation');
  else if (location === 'rural')
    parts.push('rural location insulates from rapid AI deployment but limits access to AI-native roles');

  if (parts.length === 0) parts.push('your profile aligns with the baseline trajectory for this occupation');

  // Safe adjacent pivot — highest-outlook role in same division
  const sameDivision = allOccs.filter(o => o.divisionId === occ.divisionId && o.id !== occ.id);
  sameDivision.sort((a, b) => b.hiringOutlook2028 - a.hiringOutlook2028);
  const safePivot = sameDivision[0] ?? null;

  return { adjusted2027, adjusted2028, personalVerdict, reason: parts.join('; '), wagePremiumUnlocked, safePivot };
}

// ── Verdict Badge ────────────────────────────────────────────
function VerdictBadge({ verdict }: { verdict: string }) {
  const cfg: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
    Improved:   { color: '#0891B2', bg: 'rgba(8,145,178,0.12)',  icon: <TrendingUp size={11} /> },
    Augmented:  { color: '#10B981', bg: 'rgba(16,185,129,0.12)', icon: <CheckCircle2 size={11} /> },
    Emerging:   { color: '#4F46E5', bg: 'rgba(79,70,229,0.12)',  icon: <Sparkles size={11} /> },
    Pressured:  { color: '#F43F5E', bg: 'rgba(244,63,94,0.12)',  icon: <TrendingDown size={11} /> },
    Insulated:  { color: '#15803D', bg: 'rgba(21,128,61,0.12)',  icon: <Shield size={11} /> },
  };
  const c = cfg[verdict] ?? cfg.Improved;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold" style={{ color: c.color, background: c.bg }}>
      {c.icon}
      {verdict}
    </span>
  );
}

// ── Segmented Button Group ───────────────────────────────────
function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string; sub?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {options.map(opt => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={`px-2 py-2 rounded-md text-center transition-colors border ${
            value === opt.id
              ? 'bg-[#1E2738] border-cyan-500/40 text-[#F1F5F9]'
              : 'bg-[#0F1520] border-[#1E2738] text-[#64748B] hover:text-[#94A3B8]'
          }`}
        >
          <div className="text-[10px] font-medium leading-tight">{opt.label}</div>
          {opt.sub && <div className="text-[8px] text-[#475569] mt-0.5">{opt.sub}</div>}
        </button>
      ))}
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────
export default function CareerCheckModal({ open, onClose, occupations, onLocate }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [experience, setExperience] = useState<Experience>('mid');
  const [location, setLocation] = useState<LocationTier>('metro');
  const [fluency, setFluency] = useState<Fluency>('none');
  const [searchText, setSearchText] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [dropdownOpen]);

  useEffect(() => {
    // Reset the form when the modal closes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!open) { setSelectedId(null); setSearchText(''); setDropdownOpen(false); }
  }, [open]);

  const selectedOcc = useMemo(() => occupations.find(o => o.id === selectedId) ?? null, [selectedId, occupations]);

  const groupedOccs = useMemo(() => {
    const search = searchText.toLowerCase().trim();
    const filtered = !search
      ? occupations
      : occupations.filter(o =>
          o.title.toLowerCase().includes(search) ||
          o.ncoCode.includes(search) ||
          o.divisionName.toLowerCase().includes(search),
        );
    const map = new Map<string, Occupation[]>();
    for (const o of filtered) {
      if (!map.has(o.divisionName)) map.set(o.divisionName, []);
      map.get(o.divisionName)!.push(o);
    }
    return Array.from(map.entries());
  }, [occupations, searchText]);

  const readout = useMemo(() => {
    if (!selectedOcc) return null;
    return computeReadout(selectedOcc, experience, location, fluency, occupations);
  }, [selectedOcc, experience, location, fluency, occupations]);

  if (!open) return null;

  const handleSelectOcc = (occ: Occupation) => {
    setSelectedId(occ.id);
    setSearchText(occ.title);
    setDropdownOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[#111622] border border-[#1E2738] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E2738] sticky top-0 bg-[#111622] z-10">
          <div className="flex items-center gap-2">
            <Target size={16} className="text-cyan-400" />
            <h2 className="text-sm font-bold text-[#F1F5F9]">Check My Career (2027–28)</h2>
          </div>
          <button onClick={onClose} className="text-[#64748B] hover:text-[#F1F5F9] p-1 rounded hover:bg-[#1E2738] transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-4 space-y-4">
          {/* Step 1: Occupation */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1.5 block">
              1. Select Your Closest Occupation
            </label>
            <div className="relative" ref={dropdownRef}>
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  placeholder="Search 160 roles or NCO code..."
                  value={searchText}
                  onChange={e => { setSearchText(e.target.value); setDropdownOpen(true); if (selectedId) setSelectedId(null); }}
                  onFocus={() => setDropdownOpen(true)}
                  className="w-full bg-[#0F1520] text-[#F1F5F9] placeholder:text-[#475569] border border-[#1E2738] rounded-lg pl-9 pr-3 py-2 text-[12px] focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>
              {dropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-[#0F1520] border border-[#1E2738] rounded-lg max-h-56 overflow-y-auto z-20 shadow-xl">
                  {groupedOccs.length === 0 ? (
                    <div className="px-3 py-4 text-center text-[11px] text-[#64748B]">No matching roles found</div>
                  ) : (
                    groupedOccs.map(([division, occs]) => (
                      <div key={division}>
                        <div className="px-3 py-1 text-[9px] uppercase tracking-wider text-[#475569] bg-[#111622] sticky top-0">
                          {division}
                        </div>
                        {occs.map(o => (
                          <button
                            key={o.id}
                            onClick={() => handleSelectOcc(o)}
                            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-[#1E2738] transition-colors text-left"
                          >
                            <span className="text-[11px] text-[#CBD5E1]">{o.title}</span>
                            <span className="text-[9px] font-mono text-[#475569]">{o.ncoCode}</span>
                          </button>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Step 2: Experience */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1.5 block">2. Experience Level</label>
            <Segmented
              value={experience}
              onChange={setExperience}
              options={[
                { id: 'fresher', label: 'Student / Fresher', sub: '0–2 yrs' },
                { id: 'mid', label: 'Mid-Career', sub: '3–8 yrs' },
                { id: 'senior', label: 'Senior / Lead', sub: '9+ yrs' },
              ]}
            />
          </div>

          {/* Step 3: Location */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1.5 block">3. Work Location Tier</label>
            <Segmented
              value={location}
              onChange={setLocation}
              options={[
                { id: 'metro', label: 'Metro AI Hub', sub: 'BLR/Hyd/PUN/MAA/NCR/MUM' },
                { id: 'tier2', label: 'Tier-2 / Tier-3', sub: 'City' },
                { id: 'rural', label: 'Rural / Semi-Urban' },
              ]}
            />
          </div>

          {/* Step 4: AI Fluency */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1.5 block">4. Current AI Fluency</label>
            <Segmented
              value={fluency}
              onChange={setFluency}
              options={[
                { id: 'none', label: 'None yet' },
                { id: 'copilot', label: 'Daily Copilot User' },
                { id: 'builder', label: 'Builds / Integrates AI' },
              ]}
            />
          </div>

          {/* Readout */}
          {readout && selectedOcc ? (
            <div className="rounded-lg border border-[#1E2738] bg-[#0F1520] p-4 space-y-3">
              {/* Verdict + Exposure */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <VerdictBadge verdict={readout.personalVerdict} />
                  <span className="text-[10px] text-[#64748B]">{selectedOcc.title}</span>
                </div>
                <div className="text-right">
                  <div className="text-[9px] text-[#64748B]">Adjusted Exposure</div>
                  <div className="font-mono text-[13px] font-bold tabular-nums text-[#F1F5F9]">
                    {readout.adjusted2027.toFixed(1)} → {readout.adjusted2028.toFixed(1)}
                  </div>
                </div>
              </div>

              {/* Wage premium */}
              {readout.wagePremiumUnlocked && selectedOcc.aiWagePremiumPct ? (
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                  <TrendingUp size={11} />
                  AI wage premium unlocked: +{selectedOcc.aiWagePremiumPct}% upside potential
                </div>
              ) : null}

              {/* Reason */}
              <p className="text-[11px] text-[#94A3B8] leading-relaxed">{readout.reason}.</p>

              {/* Action plan */}
              <div className="border-t border-[#1E2738] pt-3 space-y-2">
                <div className="text-[10px] uppercase tracking-wider text-[#64748B]">12-Month Action Plan</div>

                {/* Pivot skills */}
                {selectedOcc.pivotSkills2027 && selectedOcc.pivotSkills2027.length > 0 ? (
                  <div>
                    <div className="text-[10px] text-[#94A3B8] mb-1">Priority Skills to Build:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedOcc.pivotSkills2027.map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-[10px] bg-[#1E2738] text-[#CBD5E1] border border-[#334155]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Free tracks */}
                <div>
                  <div className="text-[10px] text-[#94A3B8] mb-1">Free / Public Training Tracks:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['IndiaAI', 'FutureSkills Prime', 'Skill India', 'National AI Labs'].map(track => (
                      <span key={track} className="px-2 py-0.5 rounded text-[10px] bg-[#0B0E14] text-[#64748B] border border-[#1E2738]">
                        {track}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Safe pivot */}
                {readout.safePivot ? (
                  <div className="rounded-md border border-cyan-500/20 bg-cyan-500/[0.07] p-2.5">
                    <div className="text-[10px] text-cyan-400 font-medium mb-0.5">Safe Adjacent Pivot</div>
                    <div className="text-[11px] text-[#F1F5F9] font-medium">{readout.safePivot.title}</div>
                    <div className="text-[9px] text-[#64748B] mt-0.5">
                      Same division · Outlook {readout.safePivot.hiringOutlook2028 >= 0 ? '+' : ''}{readout.safePivot.hiringOutlook2028.toFixed(0)}% · {readout.safePivot.verdict2028}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="text-center py-6 text-[11px] text-[#475569]">
              Select an occupation above to see your personalized 2027–2028 readout.
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-2 pt-1">
            {selectedOcc && (
              <button
                onClick={() => onLocate(selectedOcc.id)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors text-[12px] font-semibold"
              >
                Locate on Treemap <ArrowRight size={14} />
              </button>
            )}
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1E2738] hover:bg-[#2A3548] text-[#F1F5F9] text-[12px] font-medium transition-colors border border-[#334155]"
            >
              <ArrowLeft size={14} />
              Back to Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
