// The body: the core of the U (a solid of the grey brick that the windows show at their backs), cut back under the
// entrance's porch on the south-west face.
import { frameOf, inset, prism } from "../../kit/plan.js";
import { BAND, CORE, ENTRY, FLOORS, FOOT, LOGGIA, OUTER, RED_TOP, at, loggiaBays } from "./common.js";
import { SW } from "./walls.js";

export function body(b) {
  const core = inset(OUTER, CORE);
  // the ground storey's core, with the porch cut out of its south-west side
  const w = frameOf(OUTER[SW], OUTER[SW + 1]), d = -(ENTRY.depth + 0.05);
  const notch = [at(OUTER[SW], w, ENTRY.s0, -CORE), at(OUTER[SW], w, ENTRY.s0, d), at(OUTER[SW], w, ENTRY.s1, d), at(OUTER[SW], w, ENTRY.s1, -CORE)];
  const low = [...core.slice(0, SW + 1), ...notch, ...core.slice(SW + 1)];
  prism(b, low, FOOT - 0.1, FLOORS[1] - 0.2, "brickTaupe");
  prism(b, core, FLOORS[1] - 0.2, BAND[1], "brickTaupe");
  // the red storey's core, cut back behind the south-west face's loggias (walls.js)
  const e = -(LOGGIA.depth + 0.02), lg = loggiaBays(w.l), l0 = lg[0][0] - 0.3, l1 = lg.at(-1)[1] + 0.3;
  const cut = [at(OUTER[SW], w, l0, -CORE), at(OUTER[SW], w, l0, e), at(OUTER[SW], w, l1, e), at(OUTER[SW], w, l1, -CORE)];
  prism(b, [...core.slice(0, SW + 1), ...cut, ...core.slice(SW + 1)], BAND[1], RED_TOP - 0.1, "brickTaupe");
}
