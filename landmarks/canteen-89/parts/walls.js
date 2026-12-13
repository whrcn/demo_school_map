// The outer walls on the outline's own lines: the fascia of the slab over the porch, the grey block's front
// beside it, the grey skin of the east, back and west faces with tall slits, and the red block's west face. Only
// the front is seen (panorama 62); the east, back and west faces are seen by nothing: their slits are by the rule
// drawn from the grey block's front, and the red block's west face has windows by its front's rule.
import { Boxes } from "../../kit/plan.js";
import { FOOT, LEN, S, SOFFIT, TOP, WALLS } from "./common.js";
import { skin, slitsOf } from "./faces.js";
import { redWindows } from "./porch.js";

/** The grey block's front (panorama 62, its bearings 44.8 to 53.5 degrees): a tall glazed slit beside the corner
 * of the porch, high up, and a dark one lower down a little further east. */
const EAST_FRONT = [{ a0: S.east + 0.4, a1: S.east + 1.1, y0: 6.0, y1: 13.0 }, { a0: S.east + 2.0, a1: S.east + 2.5, y0: 0.8, y1: 6.0 }];

export function walls(b) {
  const boxes = new Boxes();
  // the west face (A0 to A1): grey to the red block, then the red block under the slab, then open under it
  const west = WALLS[0], r0 = west.l + S.back, r1 = west.l + S.redFront;
  skin(boxes, "grey", west, 0, r0, FOOT, TOP, { wins: slitsOf(10, 0.5, r0 - 0.5) });
  skin(boxes, "grey", west, r0, west.l, SOFFIT, TOP);
  skin(boxes, "brickBrown", west, r0, r1, FOOT, SOFFIT, { wins: redWindows(11, r0, r1) });
  // the front (A1 to A2): the slab's fascia the whole way, and the grey block's front under it at the east end
  const front = WALLS[1];
  skin(boxes, "grey", front, 0, S.east, SOFFIT, TOP);
  skin(boxes, "grey", front, S.east, LEN, FOOT, TOP, { wins: EAST_FRONT });
  // the east face (A2 to A3) and the back (A3 to A0)
  for (const k of [2, 3]) skin(boxes, "grey", WALLS[k], 0, WALLS[k].l, FOOT, TOP, { wins: slitsOf(10 + k, 0.5, WALLS[k].l - 0.5) });
  // a pale coping on every parapet
  for (const w of WALLS) boxes.add("renderGrey", w.p, w, -0.05, w.l + 0.05, -0.55, 0.06, TOP, TOP + 0.1);
  boxes.flush(b);
}
