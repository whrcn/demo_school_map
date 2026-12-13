// The main entrance in the middle of the west front (panorama 30's close view, panoramas 42 and 24 farther): a
// deep flat canopy faced in pale grey granite over the middle five bays, on two square granite piers at its
// front corners, a thinner slab over it standing a little farther out; under it the entrance hall's glass wall,
// two storeys tall, in a grid of dark mullions; a landing under the canopy and steps across its whole front. The
// school's name on the canopy's fascia is not drawn.
import { Boxes } from "../../kit/plan.js";
import { ENTRY, FLOOR, FLOORS, FOOT, HEAD, PW, STEP, TREAD, WEST, bays } from "./common.js";

export function entrance(b) {
  const x = new Boxes();
  const w = WEST, { pier } = bays(w);
  const s0 = pier(ENTRY.bay0), s1 = pier(ENTRY.bay1), O = ENTRY.out;
  // the glass wall, its foot in the landing and its head in the band over the second storey
  const g0 = s0 + PW / 2, g1 = s1 - PW / 2, gTop = FLOORS[1] + HEAD + 0.05;
  x.add("glassPale", w.p, w, g0 - 0.04, g1 + 0.04, -0.55, -0.45, FLOOR - 0.05, gTop);
  const m = Math.round((g1 - g0) / 1.5);
  for (let i = 1; i < m; i++) {
    const s = g0 + ((g1 - g0) * i) / m;
    x.add("iron", w.p, w, s - 0.05, s + 0.05, -0.48, -0.38, FLOOR - 0.04, gTop - 0.02);
  }
  for (const h of [FLOOR + 3.0, FLOORS[1] + 0.2, FLOORS[1] + 1.9]) x.add("iron", w.p, w, g0 - 0.02, g1 + 0.02, -0.48, -0.37, h - 0.06, h + 0.06);
  // the canopy: a deep granite box, and the thinner slab over it
  x.add("claddingPale", w.p, w, s0 - 0.9, s1 + 0.9, -0.3, O + 0.1, ENTRY.under, ENTRY.top);
  x.add("claddingPale", w.p, w, s0 - 1.2, s1 + 1.2, -0.3, O + 0.4, ENTRY.top - 0.02, ENTRY.slab);
  // the two piers at its front corners, about 1.6 m square, from the landing into the canopy
  for (const s of [s0, s1]) x.add("claddingPale", w.p, w, s - 0.8, s + 0.8, O - 1.7, O - 0.1, FLOOR - 0.06, ENTRY.under + 0.06);
  // the landing under the canopy, then the steps down to the forecourt
  const l0 = s0 - 1.6, l1 = s1 + 1.6, land = O + 0.4;
  x.add("grey", w.p, w, l0, l1, -0.6, land, FOOT - 0.05, FLOOR);
  const n = Math.round(FLOOR / STEP);
  for (let k = 1; k < n; k++) x.add("grey", w.p, w, l0 - 0.01 * k, l1 + 0.01 * k, land + (k - 1) * TREAD - 0.02, land + k * TREAD, FOOT - 0.05, FLOOR - k * STEP);
  x.flush(b);
}
