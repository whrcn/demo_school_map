// The low east wing's top and the room on it (29, 1, 157): a grey coping on the wing's parapet, the roof
// terrace inside it, the room's flat roof with a band of blue tiles round its edge; and the bronze plaque on
// the wing's front beside the door (29, 157), drawn as a plain panel without its words.
import { Boxes, frameOf, inset, prism } from "../../kit/plan.js";
import { DEPTH, LEN, MAIN_E, ROUND, TERRACE, U, U_TOP, WING_TOP, TILES as TILE } from "./common.js";

const STONE = "renderGrey", PLAQUE = "claddingYellow";

export function wing(b) {
  const bx = new Boxes();
  // the coping on the parapet: the front, the east side, the back east of the room
  const cope = (p, q, s0, s1) => { const f = frameOf(p, q); bx.add(STONE, p, f, s0, s1, -0.4, 0.06, WING_TOP - 0.05, WING_TOP + 0.1); };
  cope([MAIN_E, 0], [LEN, 0], 0.02, LEN - MAIN_E + 0.06);
  cope([LEN, 0], [LEN, -DEPTH], -0.06, DEPTH + 0.06);
  cope([LEN, -DEPTH], [U.u1, -DEPTH], -0.06, LEN - U.u1 - 0.02);
  // the terrace, its edges in the walls round it
  bx.box(STONE, MAIN_E - 0.05, LEN - 0.3, TERRACE - 0.3, TERRACE, -DEPTH + 0.3, -0.3);
  // the room's roof: a band of blue tiles standing out round it, a flat grey top inside
  const plan = [[U.u0, -DEPTH], [U.u0, U.front], ...ROUND.map((f) => f.p), ROUND[ROUND.length - 1].q, [U.u1, -DEPTH]];
  prism(b, inset(plan, -0.45), U_TOP - 0.05, U_TOP + 0.17, TILE);
  prism(b, inset(plan, 0.1), U_TOP + 0.12, U_TOP + 0.25, STONE);
  // the plaque by the door, on the wing's front
  bx.box(PLAQUE, MAIN_E + 0.32, MAIN_E + 0.88, 1.55, 2.85, -0.02, 0.03);
  bx.flush(b);
}
