// The body: the cores of the three blocks (solids of the grey brick that the walls' openings show at their backs),
// and the flat roofs: each a slab standing out over the walls as the eaves, pale grey, a grey roof on it. A small
// plant room stands on A's west wing (panorama 60). No reference shows a roof from above.
import { Boxes, prism } from "../../kit/plan.js";
import { CORE, C6, C7, EAVE, FOOT, RA, RB, RC, RECESS, WALL, WING_A, WING_B, WING_C, at, insetBy } from "./common.js";

/** C's plan with its west corner cut back for the open entrance (RECESS): the ground storey's core. */
function cNotched() {
  const nw = WALL.cNW, sw = WALL.cSW, d = RECESS.d;
  const n1 = at(C6, nw, nw.l - RECESS.nw, 0), n2 = at(C6, nw, nw.l - RECESS.nw, -d);
  const n3 = at(at(C7, sw, d, 0), nw, -d, 0);
  const n4 = at(C7, sw, RECESS.sw, -d), n5 = at(C7, sw, RECESS.sw, 0);
  // C0 .. C6, then the notch in place of C7
  return { plan: [...RC.slice(0, 7), n1, n2, n3, n4, n5], d: [0, 0, CORE, CORE, CORE, CORE, CORE, 0, 0, 0, 0, CORE] };
}

export function body(b) {
  // A: one core, from below the foot into the eaves' slab
  prism(b, insetBy(RA, RA.map(() => CORE)), FOOT - 0.1, WING_A.soffit + 0.05, "brickTaupe");
  // B: its sides on C (B3 to B6) go to the outline, where C's core meets them
  const bIn = [CORE, CORE, CORE, 0, 0, 0, CORE];
  prism(b, insetBy(RB, bIn), FOOT - 0.1, WING_B.soffit + 0.05, "brickTaupe");
  // C: the ground storey's core cut back at the west corner, then to B's roof meeting B on C0 to C2, then the rest
  const n = cNotched();
  prism(b, insetBy(n.plan, n.d), FOOT - 0.1, RECESS.top, "brickTaupe");
  const cLow = RC.map((_, k) => (k < 2 ? 0 : CORE));
  prism(b, insetBy(RC, cLow), RECESS.top, WING_B.top - 0.2, "brickTaupe");
  prism(b, insetBy(RC, RC.map(() => CORE)), WING_B.top - 0.2, WING_C.soffit + 0.05, "brickTaupe");
}

/** The roofs: each block's slab EAVE out from its walls (B's not over C), its pale fascia from the soffit to the top,
 * and a grey roof on it a little in from its edge. */
export function roof(b) {
  const slab = (plan, d, wing) => {
    prism(b, insetBy(plan, d), wing.soffit, wing.top, "claddingPale");
    prism(b, insetBy(plan, d.map((v) => v + 0.45)), wing.top - 0.1, wing.top + 0.04, "roofGrey");
  };
  slab(RA, RA.map(() => -EAVE), WING_A);
  slab(RC, RC.map(() => -EAVE), WING_C);
  slab(RB, [-EAVE, -EAVE, -EAVE, 0.02, 0.02, 0.02, -EAVE], WING_B);
  // a plant room on A's west wing (panorama 60: a dark grey box just showing over the fascia from 33 m, at bearings
  // 76 to 83 degrees once the heading is fitted: about 4 m wide; taken as 3.6 m over the roof and 4 m back from the front, which only its top over the fascia shows)
  const x = new Boxes();
  x.box("grey", -26.0, -21.5, WING_A.top - 0.05, WING_A.top + 3.6, -21.0, -17.2);
  x.flush(b);
}

