// The brick box: the three upper storeys of A's four wings. Its four outer faces and the south wing's face on
// the court are warm mid-grey brick with red-lined recesses in bays (faces.js); the portal is cut through the
// south wing up to the foot of the top row; the flat roof lies behind a tall plain parapet.
import { Boxes, inset, prism } from "../../kit/plan.js";
import { FACES, FOOT, PORTAL, RINGS, ROOF } from "./common.js";
import { brickFace } from "./faces.js";

const A = RINGS["RELATION-2531860"];
/** The stretches of blank brick that carry the building's name: the east face's south end, from its corner
 * to the court's line (panoramas 24 and 42), and the west face's north end (panorama 2). Names are not drawn. */
export const BLANK = { east: [[0, 20.5]], west: [[0, 6.5]] };

export function box(b) {
  const boxes = new Boxes(), { u0, u1, top } = PORTAL, cs = FACES.courtS;
  brickFace(boxes, FACES.south, 11, { open: [{ s0: u0, s1: u1, y0: FOOT, y1: top }], alt: true });
  brickFace(boxes, FACES.east, 12, { blank: BLANK.east, alt: true });
  brickFace(boxes, FACES.north, 13);
  brickFace(boxes, FACES.west, 14, { blank: BLANK.west, alt: true });
  // the south wing's face on the court: s runs from the court's east end, so the portal is near its far end
  const e = 70.9;
  brickFace(boxes, cs, 15, { open: [{ s0: e - u1, s1: e - u0, y0: FOOT, y1: top }] });
  boxes.flush(b);
}

/** The flat roof behind the parapets. */
export function roof(b) {
  prism(b, inset(A.outer, 0.3), ROOF, ROOF + 0.2, "roofGrey", [inset(A.holes[0], -0.2)]);
}
