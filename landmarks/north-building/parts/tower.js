// The tower: square, five storeys, grey brick, in the middle of the south front. The door is at its foot. Each
// storey above has one window in the middle of the south face, with a pale lintel and sill; the top storey has
// three small windows in a row on every face, a pale stone lintel band over them and a carved pale stone panel
// on brackets under them (Commons 54, 124, 175, 189; panorama 91). The carving is not drawn.
import { Boxes, prism, wallsOf, inset } from "../../kit/plan.js";
import { FOOT, FLOOR, TOWER, GLASS_IN } from "./common.js";
import { TOWER_PLAN, TW, PALE, wall, wallFace } from "./shapes.js";

/** The door's opening: its half width and its head above the main floor (leaves 2.35 m, a light over them). */
export const DOOR = { half: 0.95, head: 3.2, leaf: 2.35 };
const MID = TW, T = TOWER.top;
/** The single windows, measured down from the tower's wall top (Commons 189: the fourth storey's window ends
 * 0.9 m under the panel, the third's is 5 m lower, the second's 5.3 m lower again). */
const ONE = { w: 1.3, tops: [-14.8, -9.5, -4.5], h: 2.0 };
/** The top storey, down from the wall's top: the three windows, the panel under them. */
const TOP = { y0: -2.4, y1: -1.3, panel: -3.6, split: -4.3 };

/** How far the top storey stands out of the shaft below it, on a brick corbel course: the tower's outline widens
 * under its eaves in Commons 124 and 137 although the camera looks up (estimated). */
const CORBEL = 0.25;

/** The top storey of a face: three windows, the lintel band, the panel and its brackets, all standing CORBEL out. */
function topStorey(bx, w) {
  const y0 = T + TOP.y0, y1 = T + TOP.y1, p0 = T + TOP.panel, P = CORBEL, ys = T + TOP.split;
  const cols = [-2.15, 0, 2.15].map((d) => ({ s: MID + d, w: 1.2, wins: [[y0, y1, { sill: 0.12, lintel: 0.34, panes: [2, 2] }]] }));
  wallFace(bx, w, -P, w.l + P, ys, T, cols, { front: P });
  // the corbel course under it: two steps of brick
  bx.add("brickGrey", w.p, w, -P * 0.6, w.l + P * 0.6, -0.3, P * 0.6, ys - 0.22, ys + 0.02);
  bx.add("brickGrey", w.p, w, -P * 0.3, w.l + P * 0.3, -0.3, P * 0.3, ys - 0.44, ys - 0.2);
  bx.add(PALE, w.p, w, MID - 3.4, MID + 3.4, -0.4 + P, 0.06 + P, y1 + 0.02, y1 + 0.36);
  bx.add(PALE, w.p, w, MID - 3.5, MID + 3.5, -0.1 + P, 0.32 + P, p0, y0 - 0.05);
  bx.add(PALE, w.p, w, MID - 3.62, MID + 3.62, -0.1 + P, 0.4 + P, y0 - 0.2, y0 - 0.06);
  for (const d of [-3.1, -1.05, 1.05, 3.1]) bx.add(PALE, w.p, w, MID + d - 0.16, MID + d + 0.16, -0.1 + P, 0.26 + P, p0 - 0.45, p0 + 0.03);
}

export function tower(b) {
  const bx = new Boxes();
  prism(b, inset(TOWER_PLAN, GLASS_IN), FOOT + 0.1, T - 0.2, "glass");
  prism(b, inset(TOWER_PLAN, 1.2), FOOT + 0.2, T - 0.4, "void");
  const [north, west, south, east] = wallsOf(TOWER_PLAN);
  const one = (k) => [T + ONE.tops[k] - ONE.h, T + ONE.tops[k]];
  const split = FLOOR + DOOR.head + 0.6;
  // the south face: the door, then a window to a storey
  wall(bx, south, 0, south.l, split, [{ s: MID, w: 2 * DOOR.half, wins: [[FLOOR, FLOOR + DOOR.head, { door: DOOR.leaf, sill: 0, lintel: 0.36 }]] }]);
  wallFace(bx, south, 0, south.l, split, T + TOP.split, [{ s: MID, w: ONE.w, wins: [one(0), one(1), one(2)] }]);
  // the sides: plain below the body's roof, a window in the fourth storey
  for (const w of [west, east]) {
    wall(bx, w, 0, w.l, split, []);
    wallFace(bx, w, 0, w.l, split, T + TOP.split, [{ s: MID, w: ONE.w, wins: [one(2)] }]);
  }
  // the north face stands inside the body up to the roof: only its upper part is drawn
  wallFace(bx, north, 0, north.l, FLOOR + 10, T + TOP.split, []);
  for (const w of [north, west, south, east]) topStorey(bx, w);
  bx.flush(b);
}
