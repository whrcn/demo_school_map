// The walls' faces, every wall by one rule (panorama 71's close views of the west front, panorama 24's of the west
// front and, at a slant, the south face): a plain warm grey-brown wall standing in the outline's plane up to the
// parapet, one opening a bay, set back to the glass; in each opening two windows with a dull red strip between
// them and a dark grey grille across the foot. The north part of the west front has narrow windows: one pane and
// the red strip on its south side. The court's walls, which no photograph shows, are drawn by the same rule, plainer.
import { Boxes } from "../../kit/plan.js";
import { CORE, COURT, ENTRY, FLOORS, FOOT, GRILLE, HEAD, NARROW, NORTH, OPEN, OUTER, SILL, STRIP, TOP, WALL_BACK, WEST, bays, wallsOfRing } from "./common.js";

/** The wall's colour: a warm grey-brown in panorama 71 (lit), darker grey in panorama 24 (in shade): Xianlin's
 * warm mid-grey, the nearest of the kit's colours. */
export const WALL = "renderTaupe";

const same = (w, v) => Math.hypot(w.p[0] - v.p[0], w.p[1] - v.p[1]) < 0.01;

/**
 * The faces of one wall. `holes`: [s0, s1, y0, y1] where nothing is drawn (the entrance). `narrow(j)`: whether bay
 * j has the narrow window. `detail`: the windows' frames (left out on the court's walls, to keep to the budget).
 */
export function grid(x, w, { holes = [], narrow = () => false, detail = true } = {}) {
  const { n, bay, at } = bays(w);
  const free = (a, c, y0, y1) => {
    let out = [[a, c]];
    for (const [h0, h1, hy0, hy1] of holes) {
      if (hy1 <= y0 || hy0 >= y1) continue;
      out = out.flatMap(([p, q]) => (h1 <= p || h0 >= q ? [[p, q]] : [[p, Math.min(q, h0)], [Math.max(p, h1), q]].filter(([u, v]) => v - u > 0.01)));
    }
    return out;
  };
  const wall = (a, c, y0, y1) => { for (const [u, v] of free(a, c, y0, y1)) x.add(WALL, w.p, w, u, v, WALL_BACK, 0, y0, y1); };
  const rows = FLOORS.map((f) => [f + SILL, f + HEAD]);
  // the bands: from the foot to the first row, between the rows, and the parapet over the last
  let y = FOOT;
  for (const [a, c] of rows) { wall(0, w.l, y, a); y = c; }
  wall(0, w.l, y, TOP);
  for (const [a, c] of rows) {
    // the openings, each centred in its bay; the wall between them
    const open = [];
    for (let j = 0; j < n; j++) {
      const mid = at(j) + bay / 2, half = Math.min(narrow(j) ? NARROW : OPEN, bay - 0.8) / 2;
      open.push([mid - half, mid + half, j]);
    }
    let s = 0;
    for (const [u, v] of open) { wall(s, u, a, c); s = v; }
    wall(s, w.l, a, c);
    for (const [u, v, j] of open) {
      const f = free(u, v, a, c);
      if (f.length !== 1 || f[0][1] - f[0][0] < v - u - 0.01) continue;
      const g = a + GRILLE;
      // the dark grey grille across the foot, a little behind the wall's face
      x.add("screenGrey", w.p, w, u + 0.02, v - 0.02, -0.24, -0.18, a - 0.03, g);
      // the red strip: between the two panes, or at the narrow window's south side (panorama 71)
      const r0 = narrow(j) ? v - STRIP : (u + v) / 2 - STRIP / 2;
      x.add("frameRed", w.p, w, r0, r0 + STRIP + (narrow(j) ? 0.03 : 0), -(CORE + 0.04), -0.3, a - 0.04, c + 0.04);
      if (!detail) continue;
      // the windows' frames: a sill rail over the grille and a transom in each pane
      const ironH = (s0, s1, h) => x.add("iron", w.p, w, s0, s1, -(CORE + 0.015), -(CORE - 0.05), h - 0.04, h + 0.04);
      ironH(u - 0.02, v + 0.02, g + 0.02);
      ironH(u - 0.02, v + 0.02, g + 0.62 * (c - g));
      if (!narrow(j)) {
        for (const m of [u + (r0 - u) / 2, r0 + STRIP + (v - r0 - STRIP) / 2]) x.add("iron", w.p, w, m - 0.035, m + 0.035, -(CORE + 0.015), -(CORE - 0.05), g, c + 0.03);
      }
    }
  }
  // the parapet's coping, a little proud of the wall
  x.add(WALL, w.p, w, -0.02, w.l + 0.02, WALL_BACK - 0.05, 0.05, TOP - 0.03, TOP + 0.12);
}

export function faces(b) {
  const x = new Boxes();
  const { at } = bays(WEST);
  // the entrance (entrance.js) stands in place of the two lowest storeys over bays ENTRY.bay0 to ENTRY.bay1 - 1
  const hall = [at(ENTRY.bay0), at(ENTRY.bay1), FOOT - 1, FLOORS[2] + SILL];
  for (const w of wallsOfRing(OUTER)) {
    if (same(w, WEST)) grid(x, w, { holes: [hall], narrow: (j) => j < NORTH });
    else grid(x, w);
  }
  for (const w of wallsOfRing(COURT)) grid(x, w, { detail: false });
  x.flush(b);
}
