// The arcade at the west end (22, 23, 27, 28): its floor two low steps over the path, the step along its open
// sides, dark grey bases at the feet of its piers (23), and a plain ceiling under its lean-to.
import { Boxes } from "../../kit/plan.js";
import { ARC_E, ARC_FLOOR, ARC_N, ARC_TOP, FOOT, RENDER as WALL } from "./common.js";

const STONE = "renderGrey";

export function arcade(b) {
  const bx = new Boxes();
  // the floor, its edges in the walls round it
  bx.box(STONE, 0.3, ARC_E + 0.05, FOOT + 0.2, ARC_FLOOR, ARC_N - 0.05, -0.3);
  // the step along the west front and round the corner under the big arch
  bx.box(STONE, -0.4, 0.05, FOOT + 0.2, ARC_FLOOR / 2, ARC_N + 0.05, 0.4);
  bx.box(STONE, -0.4, ARC_E - 0.05, FOOT + 0.2, ARC_FLOOR / 2, -0.05, 0.4);
  // the piers' bases: on the west front between and beside the arches (s along it from its north end)
  for (const [s0, s1] of [[0.05, 0.38], [1.32, 1.83], [2.77, 3.28], [4.22, 4.74]]) {
    bx.box(STONE, -0.04, 0.39, ARC_FLOOR - 0.05, ARC_FLOOR + 0.17, ARC_N + s0, ARC_N + s1);
  }
  // and on the south end, east of the big arch
  bx.box(STONE, 1.945, ARC_E - 0.05, ARC_FLOOR - 0.05, ARC_FLOOR + 0.17, -0.39, 0.04);
  // the ceiling
  bx.box(WALL, 0.3, ARC_E + 0.05, ARC_TOP - 0.2, ARC_TOP - 0.1, ARC_N - 0.05, -0.3);
  bx.flush(b);
}
