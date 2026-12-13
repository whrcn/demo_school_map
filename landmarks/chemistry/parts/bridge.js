// The bridge block between B's south-east corner and A's south-west corner, which OpenStreetMap does not draw
// (panorama 10, bearings 327 to 14 degrees): an open passage on dark columns, a storey with small red-framed
// windows set back over it, a pale band, then four storeys of windows each in a deep red panel in a warm grey grid,
// on the south face and (by the same rule; panorama 19 sees it far off) the north face.
import { Boxes, inset, prism } from "../../kit/plan.js";
import { BR_DEPTH, BR_FLOORS, BR_ROOF, BR_SET, BR_SOFFIT, BR_TOP, CORE, FOOT, bridgePlan, ringWalls } from "./common.js";

/** The grid: one panel a bay of about BAY across; each panel PW wide from its storey's floor + 0.4 to + 3.5, its
 * window WW wide from + 0.9 to + 2.9. */
const BAY = 3.6, PW = 2.7, WW = 1.5;
const GLASS = 0.5;

function face(x, w, s0, s1) {
  const n = Math.max(1, Math.round((s1 - s0) / BAY)), step = (s1 - s0) / n;
  const mids = Array.from({ length: n }, (_, j) => s0 + (j + 0.5) * step);
  // the pale grid: bands between the rows of panels, piers between the panels
  let y = BR_SOFFIT + 0.9;
  for (const f of BR_FLOORS) {
    x.add("concreteMauve", w.p, w, s0 - 0.3, s1 + 0.3, -0.35, 0.02, y, f + 0.42);
    y = f + 3.48;
  }
  x.add("concreteMauve", w.p, w, s0 - 0.3, s1 + 0.3, -0.35, 0.02, y, BR_TOP);
  const edges = [s0 - 0.3, ...mids.flatMap((m) => [m - PW / 2, m + PW / 2]), s1 + 0.3];
  for (let i = 0; i + 1 < edges.length; i += 2) x.add("concreteMauve", w.p, w, edges[i], edges[i + 1], -0.35, 0.02, BR_SOFFIT + 0.95, BR_TOP - 0.05);
  // the red panels, set back in the grid, each round its window; the window's mullion
  for (const f of BR_FLOORS) {
    for (const m of mids) {
      const a = m - PW / 2 - 0.05, c = m + PW / 2 + 0.05, u = m - WW / 2, v = m + WW / 2;
      x.add("paintRed", w.p, w, a, u, -0.42, -0.3, f + 0.37, f + 3.53);
      x.add("paintRed", w.p, w, v, c, -0.42, -0.3, f + 0.37, f + 3.53);
      x.add("paintRed", w.p, w, u - 0.01, v + 0.01, -0.42, -0.3, f + 0.37, f + 0.9);
      x.add("paintRed", w.p, w, u - 0.01, v + 0.01, -0.42, -0.3, f + 2.9, f + 3.53);
      x.add("iron", w.p, w, m - 0.04, m + 0.04, -(GLASS - 0.01), -(GLASS - 0.06), f + 0.9, f + 2.9);
    }
  }
}

export function bridge(b) {
  const x = new Boxes();
  // the pale band under the block, its soffit over the passage
  const plan = bridgePlan(BR_SET, BR_SET + BR_DEPTH);
  prism(b, plan, BR_SOFFIT, BR_SOFFIT + 1.0, "stoneWarm");
  prism(b, inset(plan, GLASS), BR_SOFFIT + 0.95, BR_ROOF - 0.25, "glass");
  prism(b, inset(plan, 0.3), BR_ROOF - 0.3, BR_ROOF, "roofGrey");
  // the storey with small windows, set back over the passage
  const mezz = bridgePlan(BR_SET + 2.6, BR_SET + BR_DEPTH - 2.6, CORE + 0.05);
  prism(b, mezz, 5.0, BR_SOFFIT + 0.05, "grey");
  // the two long faces: those whose outward side is south or north
  const walls = ringWalls(plan).filter((w) => Math.abs(w.n[1]) > 0.8);
  for (const w of walls) {
    // the visible stretch, between A's and B's faces
    face(x, w, CORE + 0.1, w.l - CORE - 0.1);
    // the passage's columns, under the face
    const k = Math.max(1, Math.round((w.l - 2 * CORE) / 7.2));
    for (let i = 0; i <= k; i++) {
      const s = CORE + 0.6 + (i * (w.l - 2 * CORE - 1.2)) / k;
      x.add("screenGrey", w.p, w, s - 0.4, s + 0.4, -1.4, -0.6, FOOT, BR_SOFFIT + 0.1);
    }
  }
  for (const w of ringWalls(mezz).filter((v) => Math.abs(v.n[1]) > 0.8)) {
    const k = Math.max(1, Math.round((w.l - 2 * CORE) / 3.6));
    for (let i = 0; i < k; i++) {
      const s = CORE + ((i + 0.5) * (w.l - 2 * CORE)) / k;
      x.add("paintRed", w.p, w, s - 0.75, s + 0.75, -0.05, 0.1, 6.45, 8.15);
      x.add("glass", w.p, w, s - 0.6, s + 0.6, 0.08, 0.13, 6.6, 8.0);
    }
  }
  x.flush(b);
}
