// The body of the building and what runs round the whole outline (193): the grey granite plinth to the ground
// floor; the pale sill band over it; the pale band at each floor, flush with the piers; the tall plain parapet
// from the top floor's band; the flat roof inside it (no photograph shows the roof: a grey slab). Behind the
// piers and openings a body of render fills the outline, SKIN inside it.
import { inset, prism } from "../../kit/plan.js";
import { BAND, FLOOR, FLOORS, FOOT, RING, ROOF, SKIN, TOP } from "./common.js";

const PALE = "claddingPale";

export function body(b) {
  // the body, under the roof's slab
  prism(b, inset(RING, SKIN), FOOT + 0.1, ROOF - 0.05, "renderGrey");
  // the plinth, 0.05 m proud, to the ground floor; the sill band over it
  prism(b, inset(RING, -0.05), FOOT, FLOOR, "grey");
  prism(b, RING, FLOOR - 0.05, FLOOR + 0.3, PALE);
  // the bands at the upper floors
  for (const f of FLOORS.slice(1)) prism(b, RING, f + BAND[0], f + BAND[1], PALE);
  // the parapet, from the top floor's band, 0.7 m thick
  prism(b, RING, ROOF + BAND[0], TOP, PALE, [inset(RING, 0.7)]);
  // its coping, 0.08 m proud (193: a thin shadow under the top edge)
  prism(b, inset(RING, -0.08), TOP - 0.25, TOP, PALE, [inset(RING, 0.6)]);
  // the roof's slab, its edge inside the parapet
  prism(b, inset(RING, 0.65), ROOF - 0.25, ROOF + 0.05, "roofGrey");
}
