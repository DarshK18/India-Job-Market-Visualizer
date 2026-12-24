import { useState } from 'react';
import { ChevronDown, Leaf, ArrowLeft } from 'lucide-react';
import { getAgricultureGroup, type CropProfile } from '../data/agricultureProfiles';
import type { WorkProfile } from '../data/agricultureRoles';

export function CropDetailContent({ profile }: { profile: Omit<WorkProfile, 'work'> | CropProfile }) {
  return <div className="crop-detail-grid">
    <div><h4>Digital assistance</h4><p>{profile.digital}</p></div>
    <div><h4>Field constraints</h4><p>{profile.constraints}</p></div>
    <div><h4>Practical skills</h4><p>{profile.skills}</p></div>
  </div>;
}

export default function AgricultureExplorer({ parentId, cropId, onCrop }: {
  parentId: string;
  cropId: string | null;
  onCrop: (id: string | null) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const group = getAgricultureGroup(parentId);
  if (!group) return null;
  const selected = group.crops.find(c => c.id === cropId);
  const choose = (id: string | null) => { setExpanded(false); onCrop(id); };
  return <section className="crop-explorer" aria-label="Agriculture crop explorer">
    <div className="crop-kicker"><Leaf size={15} /> AGRICULTURE EXPLORER</div>
    <h2>Explore crop specializations</h2>
    <p className="crop-intro">{group.summary}</p>
    <div className="crop-list">
      {group.crops.map(c => <button key={c.id} onClick={() => choose(c.id)}
        aria-pressed={selected?.id === c.id} className="crop-chip" style={{ '--crop-color': c.color } as React.CSSProperties}>
        <span />{c.name}
      </button>)}
    </div>
    {selected ? <div className="crop-card" key={selected.id} style={{ '--crop-color': selected.color } as React.CSSProperties}>
      <button className="crop-back" onClick={() => choose(null)}><ArrowLeft size={14} /> All crops</button>
      <h3>{selected.name}</h3>
      <p>{selected.work}</p>
      <button className="crop-expand" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Hide in-depth details' : 'Want an in-depth breakdown?'} <ChevronDown size={16} className={expanded ? 'rotated' : ''} />
      </button>
      {expanded && <CropDetailContent profile={selected} />}
    </div> : <p className="crop-hint">Select a crop to see its work, challenges and digital tools.</p>}
    <p className="crop-note">Crop profiles are qualitative examples. Map figures describe the broader occupation.</p>
  </section>;
}
