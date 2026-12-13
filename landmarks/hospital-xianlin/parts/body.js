// The body: the dark glass the walls' openings show (a solid the walls, panels and frames stand on), and the flat
// roofs behind the parapets (no reference shows them: plain grey slabs). The glass stands CORE behind the
// outline, round the outside, the west court and the light well.
import { prism } from "../../kit/plan.js";
import { CORE, FOOT, MAIN, R_OUTER, R_COURT, ROOF, WEST, WELL, W_ROOF, insetBy } from "./common.js";

export function body(b) {
  // the lower storeys under both roofs: the whole outline with its court and light well
  prism(b, insetBy(R_OUTER, CORE), FOOT - 0.1, W_ROOF - 0.22, "glass", [insetBy(R_COURT, CORE), insetBy(WELL, CORE)]);
  // the main block's top, over the west wing's roof: its sides on the west wing hidden in the walls there
  prism(b, insetBy(MAIN, CORE), W_ROOF - 0.37, ROOF - 0.25, "glass", [insetBy(WELL, CORE)]);
}

export function roof(b) {
  prism(b, insetBy(MAIN, 0.3), ROOF - 0.4, ROOF, "roofGrey", [insetBy(WELL, 0.3)]);
  prism(b, insetBy(WEST, 0.3), W_ROOF - 0.4, W_ROOF, "roofGrey");
}
