// The three courtyard blocks' solids: the base's window wall, then each upper storey (its slab, a plain spandrel,
// the window wall behind), the top storey's fascia at the outline, the dark attic band set back over it and the
// flat roof inside it. Each storey stands out STEP further than the one under it (parts/common.js).
import { prism } from "../../kit/plan.js";
import { ATTIC, ATTIC_IN, BASE_TOP, BLOCKS, CORE, FASCIA, FLOORS, FOOT, OFFSET, PIER_D, PIER_FACE, SILL, SLAB, SPAN_IN, STOREY, ringAt } from "./common.js";
import { M } from "./materials.js";

export function body(b) {
  for (const k of BLOCKS) {
    const holes = [k.hole];
    // the base: the window wall behind the piers, down to the foot
    prism(b, ringAt(k.outer, PIER_FACE + PIER_D), FOOT, BASE_TOP, M.base, holes);
    for (const y of FLOORS) {
      const o = OFFSET[y];
      prism(b, ringAt(k.outer, o), y, y + SLAB, M.wall, holes);
      prism(b, ringAt(k.outer, o + SPAN_IN), y + SLAB, y + SILL, M.wall, holes);
      prism(b, ringAt(k.outer, o + CORE), y + SLAB, y + STOREY, M.wall, holes);
    }
    prism(b, k.outer, FASCIA[0], FASCIA[1], M.wall, holes);
  }
}

/** The attic band and the roof inside it. */
export function roof(b) {
  for (const k of BLOCKS) {
    prism(b, ringAt(k.outer, ATTIC_IN), ATTIC[0], ATTIC[1], M.attic, [ringAt(k.hole, 0.6)]);
    prism(b, ringAt(k.outer, ATTIC_IN + 0.3), ATTIC[1] - 0.3, ATTIC[1] + 0.05, M.roof, [ringAt(k.hole, 0.9)]);
  }
}
