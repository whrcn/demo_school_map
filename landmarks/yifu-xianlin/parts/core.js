// What stands behind the walls: the body's core and its roof, and the glass of the base behind the recesses.
import { inset, prism } from "../../kit/plan.js";
import { CEILING, FOOT, PLAN, RECESS, RELIEF, ROOF, THICK } from "./common.js";

export function core(b) {
  // the body's inside, behind the windows' glass; its underside is the ceiling over the base's recesses
  prism(b, inset(PLAN, RELIEF + THICK - 0.04), CEILING, ROOF, "brickTaupe");
  // the flat roof behind the parapet (no reference shows it from above: drawn plain)
  prism(b, inset(PLAN, RELIEF + THICK - 0.02), ROOF, ROOF + 0.05, "roofGrey");
  // the base's glass wall, at the back of the recesses; behind the brick stretches it is not seen
  prism(b, inset(PLAN, RECESS + 0.05), FOOT + 0.06, CEILING + 0.05, "glass");
}
