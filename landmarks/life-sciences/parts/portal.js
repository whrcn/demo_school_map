// The main entrance on C's west face, over the entrance court (panorama 86, close view): four square pale grey
// piers from the landing at the second floor to a beam two storeys up, a wide middle bay between two narrow ones;
// the outer piers rise on to a top beam over the red parapet (the school's name on it is left out). Behind the
// piers the red wall is set back: glass doors in the middle bay with a dark panel over them, tall windows in the
// side bays. Over the beam, the fourth storey's glazing with a pale rail across it. The grand stair before it is
// outside the outline and not drawn.
import { Boxes } from "../../kit/plan.js";
import { C, C_FLOORS, C_TOP, PORTAL, wall } from "./common.js";

export function portal(b) {
  const x = new Boxes();
  const c = C.outer, w = wall(c[6], c[7]);
  const { pier: P, side: S } = PORTAL;
  const g0 = PORTAL.s - PORTAL.w / 2, g1 = PORTAL.s + PORTAL.w / 2;
  // the piers' places: outer, inner, inner, outer
  const piers = [g0, g0 + P + S, g1 - 2 * P - S, g1 - P];
  const R = PORTAL.recess + 0.1, floor = C_FLOORS[1], top4 = C_FLOORS[3], beam = PORTAL.beam, cap = C_TOP - 1.4;
  // the landing's floor in the recess
  x.add("grey", w.p, w, g0 + 0.02, g1 - 0.02, -(R + 0.05), 0.05, floor - 0.6, floor);
  // the piers, the beam over them, the top beam
  piers.forEach((p, i) => x.add("grey", w.p, w, i === 0 ? p - 0.03 : p, i === 3 ? p + P + 0.03 : p + P, -0.9, 0.15, floor - 0.6, i === 0 || i === 3 ? PORTAL.top : beam + 0.02));
  x.add("grey", w.p, w, g0 + P - 0.02, g1 - P + 0.02, -0.9, 0.12, beam, beam + 0.9);
  x.add("grey", w.p, w, g0 + P - 0.02, g1 - P + 0.02, -0.9, 0.12, cap, PORTAL.top - 0.01);
  // under the beam: the side bays' tall windows, the middle bay's doors and the dark panel over them
  const u = g0 + P, v = g1 - P, m0 = piers[1] + P, m1 = piers[2];
  const pane = (mat, a, b2, y0, y1) => x.add(mat, w.p, w, a, b2, -(R + 0.02), -(R - 0.05), y0, y1);
  for (const [a, b2] of [[u + 0.2, piers[1] - 0.2], [m1 + P + 0.2, v - 0.2]]) {
    pane("glass", a, b2, floor + 0.05, beam - 0.6);
    x.add("iron", w.p, w, (a + b2) / 2 - 0.04, (a + b2) / 2 + 0.04, -(R - 0.03), -(R - 0.1), floor + 0.06, beam - 0.61);
    for (const y of [floor + 2.6, C_FLOORS[2] + 0.4]) x.add("iron", w.p, w, a + 0.01, b2 - 0.01, -(R - 0.03), -(R - 0.1), y - 0.05, y + 0.05);
  }
  pane("glass", m0 + 0.4, m1 - 0.4, floor + 0.05, floor + 2.8);
  x.add("grey", w.p, w, m0 + 0.45, m1 - 0.45, -(R + 0.04), -(R - 0.12), floor + 1.9, floor + 2.1);
  pane("void", m0 + 0.6, m1 - 0.6, floor + 3.6, beam - 1.3);
  x.add("grey", w.p, w, m0 + 0.5, m1 - 0.5, -(R + 0.04), -(R - 0.08), floor + 3.45, floor + 3.6);
  // over the beam: the fourth storey's glazing to the top beam, a pale rail across its foot
  pane("glassPale", u, v, beam + 0.85, cap + 0.05);
  x.add("grey", w.p, w, u - 0.02, v + 0.02, -(R - 0.04), -(R - 0.3), top4 + 1.0, top4 + 1.12);
  const n = Math.max(2, Math.round((v - u) / 1.6));
  for (let i = 1; i < n; i++) {
    const s = u + (i * (v - u)) / n;
    x.add("iron", w.p, w, s - 0.04, s + 0.04, -(R - 0.03), -(R - 0.1), beam + 0.86, cap);
  }
  x.flush(b);
}
