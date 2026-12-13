// The walls' faces, every wall by one rule (panorama 63's view of the west front's two top rows, and a glimpse of
// the north face by its north-west corner): a smooth dark grey wall standing in the outline's plane up to the
// parapet, one tall opening a bay, set back deep to the glass, with a grey panel across its lower third. The west front's ground storey is the entrance's (entrance.js). The court's
// walls, which no photograph shows, are drawn by the same rule, without the frames.
import { Boxes } from "../../kit/plan.js";
import { BASE, CORE, COURT, FLOORS, FOOT, HEAD, OPEN_PART, OUTER, PANEL, SILL, TOP, WALL_BACK, WEST, bays, wallsOfRing } from "./common.js";

/** The wall's colour: a smooth dark grey in panorama 63 (overcast, the west front in shade); a lighter grey where
 * the sun is on the north face (panorama 36, through trees). Not brick: the kit's smooth mid grey. The panels at
 * the openings' feet read a little lighter than the wall (panorama 63). */
export const WALL = "grey";
const PANEL_MAT = "renderGrey";

const same = (w, v) => Math.hypot(w.p[0] - v.p[0], w.p[1] - v.p[1]) < 0.01;

/**
 * The faces of one wall. `from`: the first storey drawn (the west front's ground storey is the entrance's), and
 * `base`: where the wall begins then. `blank(j)`: whether bay j has no openings. `detail`: the panels and
 * rails in the openings.
 */
export function grid(x, w, { from = 0, base = FOOT, blank = () => false, detail = true } = {}) {
  const { n, bay, at } = bays(w);
  const wall = (a, c, y0, y1) => { if (c - a > 0.01) x.add(WALL, w.p, w, a, c, WALL_BACK, 0, y0, y1); };
  const rows = FLOORS.slice(from).map((f) => [f + SILL, f + HEAD]);
  // the bands: from the foot to the first row, between the rows, and the parapet over the last
  let y = base;
  for (const [a, c] of rows) { wall(0, w.l, y, a); y = c; }
  wall(0, w.l, y, TOP);
  const open = [];
  for (let j = 0; j < n; j++) {
    if (blank(j)) continue;
    const mid = at(j) + bay / 2, half = (OPEN_PART * bay) / 2;
    open.push([mid - half, mid + half]);
  }
  for (const [a, c] of rows) {
    // the openings, each centred in its bay; the wall between them
    let s = 0;
    for (const [u, v] of open) { wall(s, u, a, c); s = v; }
    wall(s, w.l, a, c);
    if (!detail) continue;
    for (const [u, v] of open) {
      // the grey panel across the opening's foot, a little before the glass, its ends in the wall's solid, and
      // a thin dark rail along its top
      const g = a + PANEL * (c - a);
      x.add(PANEL_MAT, w.p, w, u - 0.03, v + 0.03, -(CORE + 0.02), -(CORE - 0.1), a - 0.03, g);
      x.add("iron", w.p, w, u - 0.05, v + 0.05, -(CORE + 0.01), -(CORE - 0.13), g - 0.02, g + 0.05);
    }
  }
  // the parapet's coping, a little proud of the wall
  x.add(WALL, w.p, w, -0.02, w.l + 0.02, WALL_BACK - 0.05, 0.05, TOP - 0.03, TOP + 0.12);
}

export function faces(b) {
  const x = new Boxes();
  for (const w of wallsOfRing(OUTER)) {
    if (same(w, WEST)) grid(x, w, { from: 1, base: BASE, blank: (j) => j === 0 });
    else grid(x, w);
  }
  for (const w of wallsOfRing(COURT)) grid(x, w);
  x.flush(b);
}
