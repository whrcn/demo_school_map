// The flat roofs (none is seen: 191 looks up from below the parapets): a dark grey slab inside the parapets of
// the main block and the wings, 0.8 m under the coping's top.
import { inset, prism } from "../../kit/plan.js";
import { PLAN, ROOF, SKIN } from "./common.js";

export function roofs(b) {
  prism(b, inset(PLAN, SKIN - 0.02), ROOF - 0.3, ROOF, "roofGrey");
}
