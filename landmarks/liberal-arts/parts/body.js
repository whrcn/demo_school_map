// The body: the core of the ring (a solid of the grey brick that the walls' openings show at their backs), the
// flat roof behind the parapets, and the three corner towers with their hipped roofs.
import { Boxes, frameOf, pitchedRoof, prism } from "../../kit/plan.js";
import { BACK, CORE, FLOORS, FOOT, HOLE, OUTER, RED, ROOF, TOP, TOWERS, TOWER_RISE, TOWER_TOP, insetBy, pierced } from "./common.js";

/** The side of the outline the red wing's recessed ground storey is on (A8 to A9), and the court's side of it
 * (Aa4 to Aa0, the hole's fifth side). */
const NW_SIDE = 8, COURT_NW_SIDE = 4;

export function body(b) {
  // the core: under the red wing's ground storey, back behind its recess on both its faces
  const ground = OUTER.map((_, k) => (k === NW_SIDE ? RED.recess + 0.1 : CORE));
  const groundHole = HOLE.map((_, k) => -(k === COURT_NW_SIDE ? RED.recess + 0.1 : CORE));
  prism(b, insetBy(OUTER, ground), FOOT - 0.1, RED.soffit[0] + 0.05, "brickTaupe", [insetBy(HOLE, groundHole)]);
  prism(b, insetBy(OUTER, OUTER.map(() => CORE)), RED.soffit[0] + 0.05, ROOF - 0.35, "brickTaupe", [insetBy(HOLE, HOLE.map(() => -CORE))]);
}

/** The flat roof behind the parapets: no reference shows it; a plain grey slab. */
export function roof(b) {
  prism(b, insetBy(OUTER, OUTER.map(() => 0.3)), ROOF - 0.3, ROOF, "roofGrey", [insetBy(HOLE, HOLE.map(() => -0.3))]);
}

/** Which of each tower's sides are on the outline (the others stand over the roof, inside the ring). */
const OUTSIDE = { ne: [true, true, false, false], w: [true, true, false, false], se: [false, false, false, false] };

/** The towers: blank grey brick (panorama 72 sees the north-east one's east face without a window); a steep hipped
 * top of the same grey brick on each, its shoulders a little over the parapet (panoramas 72 and 40). */
export function towers(b) {
  const x = new Boxes();
  for (const [name, plan] of Object.entries(TOWERS)) {
    prism(b, insetBy(plan, plan.map((_, k) => (name === "w" && k === 0 ? CORE : 0.42))), FOOT - 0.1, TOWER_TOP - 0.05, "brickTaupe");
    plan.forEach((p, k) => {
      const q = plan[(k + 1) % plan.length], w = { p, q, ...frameOf(p, q) };
      if (!OUTSIDE[name][k]) {
        // over the roof only: the rest is inside the ring
        x.add("brickTaupe", p, w, 0, w.l, -0.45, 0, ROOF - 0.4, TOWER_TOP);
        return;
      }
      // the west tower's north-west face, with its loggias, is drawn with the grey walls (grey.js)
      if (name === "w" && k === 0) return;
      const slits = [];
      pierced(x, "brickTaupe", w, 0, w.l, BACK + 0.85, 0, FOOT, TOWER_TOP, slits);
      for (const [a, c, y0, y1] of slits) {
        x.add("glassPale", p, w, a, c, -0.3, -0.26, y0, y1);
        x.add("iron", p, w, a + 0.02, c - 0.02, -0.27, -0.2, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03);
        x.add("grey", p, w, a - 0.05, c + 0.05, -0.28, 0.06, y0 - 0.08, y0 + 0.02);
      }
    });
    pitchedRoof(x, "brickTaupe", plan, TOWER_TOP, TOWER_RISE, { hip: 1 });
  }
  x.flush(b);
}
