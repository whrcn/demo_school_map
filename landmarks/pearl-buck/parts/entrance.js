// The entrance (5, 6, 131, 3, 4): a porch on a stone base before the east front's door, its floor reached by
// eight stone steps between low stone cheek walls; four round columns of grey brick, two at each front corner,
// on square stone bases under square stone caps; a plain stone beam, and on it the balcony's slab with a
// balustrade of stone rails and balusters between brick piers. The small doors at the floor's level on the
// wing's east side (4, 103) and near the north end of the west front (105) have a landing and steps each.
import { Boxes } from "../../kit/plan.js";
import { BALC, BEAM_TOP, COL_R, COL_TOP, DEPTH, DOOR_S, FLOOR, FOOT, LEN, P1, PD, PORCH_D, PORCH_W, cylinder } from "./common.js";

const STONE = "smooth", BASE = "stoneGreyBuff", BRICK = "brickGreyLight";
/** The steps: eight risers from the ground at the door to the porch's floor, 0.3 m treads (5, 6). */
const RISERS = 8, TREAD = 0.3;

/** A flight of steps from a landing's edge at u0 going out along +u (dir 1) or -u (dir -1), w0 to w1 wide. */
function flight(bx, u0, dir, w0, w1, tread) {
  for (let k = 0; k < RISERS - 1; k++) {
    const y = ((k + 1) * FLOOR) / RISERS, u1 = u0 + dir * (RISERS - 1 - k) * tread;
    bx.box(STONE, Math.min(u0, u1), Math.max(u0, u1), FOOT + 0.05, y, w0, w1);
  }
}

export function entrance(b) {
  const bx = new Boxes();
  const u0 = LEN, u1 = LEN + PORCH_D, wc = -DOOR_S, h = PORCH_W / 2;
  // the porch's stone base and its floor
  bx.box(BASE, u0 + 0.03, u1, FOOT, FLOOR - 0.1, wc - h, wc + h);
  bx.box(STONE, u0, u1 + 0.05, FLOOR - 0.15, FLOOR, wc - h - 0.05, wc + h + 0.05);
  // the steps, narrower than the porch, and their cheek walls with stone caps
  const sw = 1.5;
  flight(bx, u1, 1, wc - sw, wc + sw, TREAD);
  for (const [a, c] of [[wc - sw - 0.4, wc - sw], [wc + sw, wc + sw + 0.4]]) {
    bx.box(BASE, u1, u1 + 1.0, FOOT, 1.15, a, c);
    bx.box(STONE, u1 - 0.02, u1 + 1.04, 1.15, 1.27, a - 0.04, c + 0.04);
    bx.box(BASE, u1 + 1.0, u1 + 2.35, FOOT, 0.55, a, c);
    bx.box(STONE, u1 + 1.0, u1 + 2.39, 0.55, 0.67, a - 0.04, c + 0.04);
  }
  // the columns: two at each front corner, the back one nearer the door (131, 6)
  for (const [u, w] of [[u1 - 0.3, wc - h + 0.3], [u1 - 0.3, wc + h - 0.3], [u0 + 0.55, wc - h + 0.6], [u0 + 0.55, wc + h - 0.6]]) {
    bx.box(STONE, u - 0.3, u + 0.3, FLOOR, FLOOR + 0.3, w - 0.3, w + 0.3);
    cylinder(b, STONE, u, w, COL_R + 0.04, FLOOR + 0.3, FLOOR + 0.42);
    cylinder(b, BRICK, u, w, COL_R, FLOOR + 0.42, COL_TOP - 0.3);
    cylinder(b, STONE, u, w, COL_R + 0.04, COL_TOP - 0.3, COL_TOP - 0.18);
    bx.box(STONE, u - 0.3, u + 0.3, COL_TOP - 0.18, COL_TOP, w - 0.3, w + 0.3);
  }
  // the beam, and the balcony's slab on it standing out a little further
  bx.box(STONE, u0, u1, COL_TOP, BEAM_TOP, wc - h, wc + h);
  bx.box(STONE, u0, u1 + 0.15, BEAM_TOP, BALC, wc - h - 0.15, wc + h + 0.15);
  // the balustrade: brick piers at its corners and against the wall, stone rails, stone balusters
  const e0 = wc - h - 0.05, e1 = wc + h + 0.05, fu = u1 + 0.05;
  for (const [u, w] of [[fu - 0.16, e0 + 0.16], [fu - 0.16, e1 - 0.16], [u0 + 0.18, e0 + 0.16], [u0 + 0.18, e1 - 0.16]]) {
    bx.box(BRICK, u - 0.16, u + 0.16, BALC - 0.05, BALC + 1.0, w - 0.16, w + 0.16);
    bx.box(STONE, u - 0.19, u + 0.19, BALC + 1.0, BALC + 1.1, w - 0.19, w + 0.19);
  }
  const rail = (ua, ub, wa, wb) => {
    bx.box(STONE, ua, ub, BALC, BALC + 0.12, wa, wb);
    bx.box(STONE, ua, ub, BALC + 0.86, BALC + 0.97, wa - 0.02, wb + 0.02);
  };
  rail(fu - 0.25, fu - 0.07, e0 + 0.2, e1 - 0.2);
  rail(u0 + 0.2, fu - 0.2, e0 + 0.07, e0 + 0.25);
  rail(u0 + 0.2, fu - 0.2, e1 - 0.25, e1 - 0.07);
  for (let w = e0 + 0.5; w < e1 - 0.4; w += 0.24) bx.box(STONE, fu - 0.21, fu - 0.11, BALC + 0.12, BALC + 0.86, w - 0.05, w + 0.05);
  for (const wl of [e0 + 0.16, e1 - 0.16]) for (let u = u0 + 0.5; u < fu - 0.4; u += 0.24) bx.box(STONE, u - 0.05, u + 0.05, BALC + 0.12, BALC + 0.86, wl - 0.05, wl + 0.05);

  // the wing's east door (4, 103): a landing and steps down to the east
  const dw = PD - 0.95;
  bx.box(STONE, P1, P1 + 1.0, FOOT + 0.05, FLOOR, dw - 0.6, dw + 0.6);
  flight(bx, P1 + 1.0, 1, dw - 0.6, dw + 0.6, 0.26);
  // the west front's door near its north end (105): a landing and steps down to the west
  const ww = -DEPTH + 1.85;
  bx.box(STONE, -1.0, 0, FOOT + 0.05, FLOOR, ww - 0.6, ww + 0.6);
  flight(bx, -1.0, -1, ww - 0.6, ww + 0.6, 0.26);
  bx.flush(b);
}
