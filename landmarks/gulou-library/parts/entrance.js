// The entrance (193), in the middle of the west wing's west side: in the entrance storey, four bays of glazed
// wall in dark frames behind the piers; a glazed porch standing forward of it, a little north of the middle;
// over them a thick pale canopy, its underside a little darker; a landing at the floor's level and six risers
// down to the road, wider than the canopy to the north.
import { Boxes } from "../../kit/plan.js";
import { CANOPY, ENTRY, FLOOR, FOOT, PORCH, ROWS, SKIN, STEPS, WALLS, ENTRY_WALL } from "./common.js";

const PALE = "claddingPale", SOFFIT = "renderGrey", GLASS = "glassPale", FRAME = "screenGrey", STONE = "grey";

export function entrance(b) {
  const bx = new Boxes();
  const f = WALLS[ENTRY_WALL];
  const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
  const [y0, y1] = ROWS[0];

  // ---- the glazed wall behind the piers: glass, mullions about 1.3 m apart, a transom at the porch's top --
  const G = -0.45;
  add(GLASS, ENTRY[0] + 0.1, ENTRY[1] - 0.1, -SKIN - 0.02, G, y0 - 0.02, y1 + 0.02);
  const n = Math.round((ENTRY[1] - ENTRY[0]) / 1.3);
  for (let k = 1; k < n; k++) {
    const s = ENTRY[0] + ((ENTRY[1] - ENTRY[0]) * k) / n;
    add(FRAME, s - 0.04, s + 0.04, G - 0.03, G + 0.05, y0, y1);
  }
  add(FRAME, ENTRY[0] + 0.05, ENTRY[1] - 0.05, G - 0.03, G + 0.06, PORCH.top - 0.05, PORCH.top + 0.06);

  // ---- the glazed porch: glass on three sides, a dark frame, a deep dark fascia, two doors in its front ------
  const { s0, s1, out, top } = PORCH;
  add(GLASS, s0, s1, G - 0.02, out, FLOOR + 0.02, top + 0.02);
  add(FRAME, s0 - 0.12, s1 + 0.12, G + 0.02, out + 0.12, top, top + 0.4);
  for (const s of [s0, s1]) add(FRAME, s - 0.12, s + 0.12, out - 0.25, out + 0.1, FLOOR - 0.01, top + 0.01);
  const mid = (s0 + s1) / 2;
  for (const s of [mid - 1.3, mid, mid + 1.3]) add(FRAME, s - 0.05, s + 0.05, out - 0.04, out + 0.05, FLOOR, top);
  add(FRAME, s0 + 0.05, s1 - 0.05, out - 0.04, out + 0.05, top - 0.5, top - 0.42);

  // ---- the canopy: a thick pale slab out of the second storey's band, its underside a little darker --------
  add(PALE, CANOPY.s0, CANOPY.s1, -0.1, CANOPY.out, CANOPY.y0, CANOPY.y1);
  add(SOFFIT, CANOPY.s0 + 0.15, CANOPY.s1 - 0.15, 0.03, CANOPY.out - 0.15, CANOPY.y0 - 0.04, CANOPY.y0 + 0.05);

  // ---- the landing and the steps ----------------------------------------------------------------------------
  add(STONE, STEPS.s0, STEPS.s1, -0.3, STEPS.landing, FOOT, FLOOR);
  const rise = FLOOR / STEPS.n;
  for (let k = 1; k < STEPS.n; k++) {
    add(STONE, STEPS.s0, STEPS.s1, STEPS.landing - 0.01, STEPS.landing + k * STEPS.tread, FOOT, FLOOR - k * rise);
  }
  bx.flush(b);
}
