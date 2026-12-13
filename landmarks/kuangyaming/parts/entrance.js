// The entrance on the south-west face (panorama 72): the ground storey set back behind square piers of grey stone
// under a grey beam, a glass wall in dark frames at the back, a porch floor and three steps down to the road.
import { Boxes, frameOf } from "../../kit/plan.js";
import { ENTRY, FLOORS, FOOT, OUTER } from "./common.js";
import { SW } from "./walls.js";

export function entrance(b) {
  const x = new Boxes();
  const w = { p: OUTER[SW], ...frameOf(OUTER[SW], OUTER[SW + 1]) };
  const { s0, s1, depth, piers, pier } = ENTRY, top = FLOORS[1] - 0.25, beam = top - 0.35;
  // the piers, evenly from one end of the opening to the other, and the beam over them
  for (let k = 0; k < piers; k++) {
    const a = s0 + ((s1 - s0 - pier) * k) / (piers - 1);
    x.add("grey", w.p, w, a, a + pier, -0.5, 0.1, FLOORS[0] - 0.01, beam);
  }
  x.add("grey", w.p, w, s0, s1, -0.5, 0.1, beam, top);
  // the porch's ceiling
  x.add("claddingPale", w.p, w, s0 + 0.02, s1 - 0.02, -depth - 0.08, -0.48, beam + 0.05, top - 0.03);
  // the glass wall at the back: dark glass, frames about 1.6 m apart, a transom over the doors
  const g0 = s0 + pier, g1 = s1 - pier, back = -depth;
  x.add("glass", w.p, w, g0, g1, back - 0.06, back, FLOORS[0] + 0.02, beam + 0.05);
  const n = Math.round((g1 - g0) / 1.6);
  for (let k = 0; k <= n; k++) {
    const s = g0 + ((g1 - g0) * k) / n;
    x.add("iron", w.p, w, s - 0.06, s + 0.06, back - 0.04, back + 0.06, FLOORS[0], beam + 0.08);
  }
  x.add("iron", w.p, w, g0 + 0.03, g1 - 0.03, back - 0.04, back + 0.07, FLOORS[0] + 2.7, FLOORS[0] + 2.82);
  // the porch's floor and three steps down to the road, the length of the opening and a metre more each side
  x.add("grey", w.p, w, s0, s1, -depth - 0.1, 0.6, FOOT - 0.05, FLOORS[0]);
  [0.3, 0.15, 0.0].forEach((y, k) => x.add("grey", w.p, w, s0 - 1 - 0.01 * k, s1 + 1 + 0.01 * k, 0.6 + 0.4 * k - 0.01, 1.0 + 0.4 * k, FOOT - 0.05 - 0.01 * k, y));
  x.flush(b);
}
