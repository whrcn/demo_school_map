// The flat roof behind the parapets. Not seen in any photograph: drawn flat, as the slab's level top and the
// building's straight parapets suggest.
import { inset, prism } from "../../kit/plan.js";
import { OUTER, ROOF, SKIN } from "./common.js";

export function roof(b) {
  prism(b, inset(OUTER, SKIN - 0.05), ROOF - 0.25, ROOF, "roofGrey");
}
