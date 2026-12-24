import type { Occupation } from '../types';
import { getAgricultureGroup } from '../data/agricultureProfiles';
import { sectorAccent } from '../lib/sectorStyle';
import { getAgricultureOverview } from '../data/agricultureRoles';

export default function SectorBrowser({ divisionId, occupations, onSelect, onCrop, onClose }: {
  divisionId: number;
  occupations: Occupation[];
  onSelect: (id: string) => void;
  onCrop: (parentId: string, cropId: string) => void;
  onClose: () => void;
}) {
  const roles = occupations.filter(o => o.divisionId === divisionId);
  if (!roles.length) return null;
  return <section className="sector-browser" style={{ '--sector-color': sectorAccent(divisionId) } as React.CSSProperties}>
    <div className="sector-browser-top">
      <span>SECTOR BROWSER</span><button onClick={onClose}>Close</button>
    </div>
    <h2>{roles[0].divisionName}</h2>
    <p>Choose an occupation to inspect it, or open a crop specialization where available.</p>
    <div className="sector-role-grid">{roles.map(role => {
      const group = getAgricultureGroup(role.id);
      return <div className="sector-role" key={role.id}>
        <button className="sector-role-title" onClick={() => onSelect(role.id)}>{role.title} <span>→</span></button>
        <p>{getAgricultureOverview(role.id) ?? role.tldr}</p>
        {group && <div className="sector-crops">{group.crops.map(c =>
          <button key={c.id} onClick={() => onCrop(role.id, c.id)}>{c.name}</button>)}</div>}
      </div>;
    })}</div>
  </section>;
}
