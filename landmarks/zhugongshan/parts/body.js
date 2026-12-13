// The body: the dark glass the walls' openings show (a solid CORE behind the outline on every wall, the court's
// too, that the walls, the red strips and the grilles stand on), and the flat roof behind the parapet.
import { inset, prism } from "../../kit/plan.js";
import { CORE, COURT, FOOT, OUTER, ROOF } from "./common.js";

export function body(b) {
  prism(b, inset(OUTER, CORE), FOOT - 0.1, ROOF - 0.2, "glass", [inset(COURT, CORE)]);
}

/** The flat roof: no reference shows it; a plain grey slab whose edges run into the parapet. */
export function roof(b) {
  prism(b, inset(OUTER, 0.4), ROOF - 0.35, ROOF, "roofGrey", [inset(COURT, 0.4)]);
}
