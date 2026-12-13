// The walls' faces, every wall by one rule (panorama 30's close view of the west front, panorama 24's of the north
// face and the west front's north end, panorama 57's of its south part): a grid of grey brick, a pier between
// bays and a band at each floor, standing in the outline's plane up to the parapet; in each opening, set back, a
// narrow window at the bay's one side, a dark red panel beside it, and a wide window with a white perforated
// screen across its foot. The courts' walls, which no photograph shows, are drawn by the same rule, plainer.
import { Boxes } from "../../kit/plan.js";
import { COURTS, CORE, ENTRY, FLOORS, FOOT, FRAME_BACK, HEAD, OUTER, PW, RED_FACE, SILL, TOP, WEST, bays, wallsOfRing } from "./common.js";

/** The narrow window's and the red panel's widths (panorama 30's close view: in a bay of 3.7 m a pier of about 0.8 m, a narrow window of 0.5 m, a red panel of 0.65 m and a wide window of 1.7 m). */
const NW = 0.5, RW = 0.65;
/** The frame's colour: a warm mid grey in panorama 30's close view, lighter than the dark brick of other Xianlin blocks (the nearest of the kit's colours). */
export const WALL = "concreteMauve";

/**
 * The grid of one wall. `holes`: [s0, s1, y0, y1] where nothing is drawn (the entrance hall). `detail`: the
 * windows' mullions and transoms (left out on the courts' walls, to keep to the budget).
 */
export function grid(x, w, { holes = [], detail = true } = {}) {
  const { n, pier } = bays(w);
  // the stretches of [a, c] along the wall outside the holes that reach into [y0, y1]
  const free = (a, c, y0, y1) => {
    let out = [[a, c]];
    for (const [h0, h1, hy0, hy1] of holes) {
      if (hy1 <= y0 || hy0 >= y1) continue;
      out = out.flatMap(([p, q]) => (h1 <= p || h0 >= q ? [[p, q]] : [[p, Math.min(q, h0)], [Math.max(p, h1), q]].filter(([u, v]) => v - u > 0.01)));
    }
    return out;
  };
  const brick = (a, c, y0, y1) => { for (const [u, v] of free(a, c, y0, y1)) x.add(WALL, w.p, w, u, v, FRAME_BACK, 0, y0, y1); };
  const rows = FLOORS.map((f) => [f + SILL, f + HEAD]);
  // the bands: under the first row of windows, between the rows, and the parapet over the last
  let y = FOOT;
  for (const [a, c] of rows) { brick(0, w.l, y, a); y = c; }
  brick(0, w.l, y, TOP);
  for (const [k, [a, c]] of rows.entries()) {
    // the piers: the corners' margins and one between each two bays
    brick(0, pier(0) + PW / 2, a, c);
    brick(pier(n) - PW / 2, w.l, a, c);
    for (let j = 1; j < n; j++) brick(pier(j) - PW / 2, pier(j) + PW / 2, a, c);
    // the openings' infill, set back
    for (let j = 0; j < n; j++) {
      const u = pier(j) + PW / 2, v = pier(j + 1) - PW / 2;
      if (free(u, v, a, c).length !== 1 || free(u, v, a, c)[0][1] - free(u, v, a, c)[0][0] < v - u - 0.01) continue;
      const r0 = u + NW, r1 = r0 + RW;
      // the red panel beside the narrow window, its top and foot in the bands
      x.add("frameRed", w.p, w, r0, r1, -(CORE + 0.03), RED_FACE, a - 0.05, c + 0.05);
      // the white perforated screen across the wide window's foot, near the wall's face
      x.add("paint", w.p, w, r1 + 0.03, v + 0.04, -0.21, -0.15, a - 0.04, a + 1.0);
      if (!detail) continue;
      // the windows' frames: a transom in the narrow window, a mullion and a transom in the wide one
      const ironV = (s) => x.add("iron", w.p, w, s - 0.035, s + 0.035, -(CORE + 0.015), -(CORE - 0.04), a - 0.03, c + 0.03);
      const ironH = (s0, s1, h) => x.add("iron", w.p, w, s0, s1, -(CORE + 0.015), -(CORE - 0.04), h - 0.035, h + 0.035);
      ironV((r1 + v) / 2);
      ironH(u - 0.02, r0 + 0.02, a + 0.68 * (c - a));
      ironH(r1 - 0.02, v + 0.02, a + 0.72 * (c - a));
    }
  }
  // the parapet's coping, a little proud of the brick
  x.add(WALL, w.p, w, -0.02, w.l + 0.02, FRAME_BACK - 0.05, 0.05, TOP - 0.03, TOP + 0.1);
}

export function faces(b) {
  const x = new Boxes();
  const { pier } = bays(WEST);
  // the entrance hall's glass wall under the canopy (entrance.js) stands in place of the grid's two lowest storeys
  const hall = [pier(ENTRY.bay0) + PW / 2, pier(ENTRY.bay1) - PW / 2, FOOT - 1, FLOORS[1] + HEAD];
  for (const w of wallsOfRing(OUTER)) grid(x, w, { holes: Math.hypot(w.p[0] - WEST.p[0], w.p[1] - WEST.p[1]) < 0.01 ? [hall] : [] });
  for (const ring of COURTS) for (const w of wallsOfRing(ring)) grid(x, w, { detail: false });
  x.flush(b);
}
