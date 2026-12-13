// The body: the core of the four wings (a solid behind the walls' bays, which their glass hides) and the flat roof
// inside the eave. No reference shows the roof from above; panoramas 60 and 84 show only the eave's thick pale edge.
import { inset, prism } from "../../kit/plan.js";
import { D, EAVE, FOOT, OUT, ROOF } from "./common.js";

export function body(b) {
  prism(b, inset(OUT, D.core), FOOT - 0.15, EAVE[0] + 0.02, "grey");
}

export function roof(b) {
  prism(b, inset(OUT, 0.9), ROOF - 0.1, ROOF, "roofGrey");
}
