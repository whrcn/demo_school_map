// The flat roof (192 shows only the eave, from below): a thick flat eave standing out all round over the
// walls' top, and the roof's grey surface a little above it inside. Nothing on the roof is seen, and nothing
// is drawn there.
import { inset, prism } from "../../kit/plan.js";
import { EAVE, EAVE_OUT, RING, ROOF } from "./common.js";

export function roof(b) {
  prism(b, inset(RING, -EAVE_OUT), EAVE[0], EAVE[1], "renderGrey");
  prism(b, inset(RING, 0.5), ROOF[0], ROOF[1], "roofGrey");
}
