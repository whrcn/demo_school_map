// The body: a long block of two storeys over a basement, grey brick. Its south wall stands behind the tower's
// face; the other three walls stand on the map's outline. The windows are set by rule: one to a bay, the same
// in both storeys, a basement window under each (Commons 189 for the south front, 125 and 127 for the north).
import { Boxes, prism, wallsOf, inset } from "../../kit/plan.js";
import { FOOT, FLOOR, STOREY, WALL_TOP, GLASS_IN, BAY, WIN } from "./common.js";
import { BODY_PLAN, HL, TW, wall } from "./shapes.js";

/** The columns of windows in a stretch from s0 to s1 along a wall: as many bays as fit, in the middle. */
function bays(s0, s1) {
  const n = Math.floor((s1 - s0 - 0.6) / BAY), first = (s0 + s1) / 2 - ((n - 1) * BAY) / 2;
  const wins = [0, 1].map((k) => [FLOOR + k * STOREY + WIN.sill, FLOOR + k * STOREY + WIN.head]);
  return Array.from({ length: n }, (_, k) => ({ s: first + k * BAY, w: WIN.w, wins, low: true }));
}

export function body(b) {
  const bx = new Boxes();
  // the rooms behind the glass
  prism(b, inset(BODY_PLAN, GLASS_IN), FOOT + 0.1, WALL_TOP - 0.2, "glass");
  // and a dark core inside them, so that the sun does not shine through the building
  prism(b, inset(BODY_PLAN, 1.2), FOOT + 0.2, WALL_TOP - 0.4, "void");
  const [north, west, south, east] = wallsOf(BODY_PLAN);
  for (const w of [north, west, east]) wall(bx, w, 0, w.l, WALL_TOP, bays(0, w.l));
  // the south wall, to each side of the tower (it ends inside the tower's wall)
  wall(bx, south, 0, HL - TW + 0.23, WALL_TOP, bays(0, HL - TW));
  wall(bx, south, HL + TW - 0.23, south.l, WALL_TOP, bays(HL + TW, south.l));
  bx.flush(b);
}
