// The body: the dark glass the walls' openings show (a solid the walls, piers and bands stand on), and the flat
// roofs. In A and B the glass stands CORE behind the outline, behind the loggias' back walls, and COURT_CORE
// behind the courts' walls. No reference shows the roofs: plain grey slabs.
import { inset, prism } from "../../kit/plan.js";
import { A, A_COURT, B, B_COURT, CORE, COURT_CORE, FOOT, ROOFSLAB } from "./common.js";

/** A court's ring (clockwise) moved d into the building, as a hole for prism (any way round). */
const grow = (court, d) => inset([...court].reverse(), -d);

export function body(b) {
  prism(b, inset(A, CORE), FOOT - 0.1, ROOFSLAB - 0.35, "glass", [grow(A_COURT, COURT_CORE)]);
  prism(b, inset(B, CORE), FOOT - 0.1, ROOFSLAB - 0.35, "glass", [grow(B_COURT, COURT_CORE)]);
}

/** The flat roofs of A and B, inside the dark band round them and the courts' parapets. */
export function roofs(b) {
  prism(b, inset(A, 1.1), ROOFSLAB - 0.4, ROOFSLAB + 0.2, "roofGrey", [grow(A_COURT, 0.2)]);
  prism(b, inset(B, 1.1), ROOFSLAB - 0.4, ROOFSLAB + 0.2, "roofGrey", [grow(B_COURT, 0.2)]);
}
