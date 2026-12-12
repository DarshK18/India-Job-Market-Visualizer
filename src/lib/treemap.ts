import { hierarchy, treemap, treemapSquarify } from 'd3-hierarchy';
import type { Occupation, AreaScale, TreemapResult, TileRect, GroupRect } from '../types';

interface TreemapNodeData {
  name: string;
  value?: number;
  id?: string;
  occupation?: Occupation;
  divisionId?: number;
  children?: TreemapNodeData[];
}

export function computeTreemap(
  occupations: Occupation[],
  dims: { width: number; height: number },
  areaScale: AreaScale
): TreemapResult {
  if (occupations.length === 0 || dims.width < 10 || dims.height < 10) {
    return { tiles: [], groups: [] };
  }

  // Group occupations by NCO division
  const divisionMap = new Map<number, Occupation[]>();
  for (const occ of occupations) {
    if (!divisionMap.has(occ.divisionId)) {
      divisionMap.set(occ.divisionId, []);
    }
    divisionMap.get(occ.divisionId)!.push(occ);
  }

  // Build hierarchy data structure
  const rootData: TreemapNodeData = {
    name: 'root',
    children: Array.from(divisionMap.entries()).map(([divId, occs]) => ({
      name: occs[0].divisionName,
      divisionId: divId,
      children: occs.map(o => {
        const rawArea = o.workforceCrore;
        const area = areaScale === 'total' ? rawArea : Math.pow(Math.max(rawArea, 0.01), 0.4);
        return {
          name: o.title,
          id: o.id,
          occupation: o,
          value: area,
        };
      }),
    })),
  };

  const root = hierarchy<TreemapNodeData>(rootData)
    .sum(d => d.value ?? 0)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));

  const treemapLayout = treemap<TreemapNodeData>()
    .tile(treemapSquarify.ratio(1.15))
    .size([dims.width, dims.height])
    .paddingInner(2)
    .paddingOuter(4)
    .paddingTop(20)
    .round(true);

  // treemap mutates nodes in place, adding x0/y0/x1/y1; cast to access them
  const laidOut = treemapLayout(root) as unknown as {
    children?: {
      x0: number; y0: number; x1: number; y1: number;
      data: TreemapNodeData;
      children?: { x0: number; y0: number; x1: number; y1: number; data: TreemapNodeData }[];
    }[];
  };

  const tiles: TileRect[] = [];
  const groups: GroupRect[] = [];

  laidOut.children?.forEach(divNode => {
    const gx = divNode.x0;
    const gy = divNode.y0;
    const gw = divNode.x1 - divNode.x0;
    const gh = divNode.y1 - divNode.y0;

    if (gw > 0 && gh > 0) {
      groups.push({
        id: divNode.data.divisionId ?? 0,
        name: divNode.data.name,
        x: gx,
        y: gy,
        w: gw,
        h: gh,
      });
    }

    divNode.children?.forEach(leaf => {
      const tw = leaf.x1 - leaf.x0;
      const th = leaf.y1 - leaf.y0;
      if (tw > 0 && th > 0 && leaf.data.occupation) {
        tiles.push({
          id: leaf.data.id ?? leaf.data.name,
          occupation: leaf.data.occupation,
          x: leaf.x0,
          y: leaf.y0,
          w: tw,
          h: th,
        });
      }
    });
  });

  return { tiles, groups };
}
