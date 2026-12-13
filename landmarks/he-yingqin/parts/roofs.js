// The roofs, of blue glazed tiles (22, 23, 27, 1): the main block's low gabled roof, its ridge north to south;
// the tall gabled block's steeper one, its ridge east to west; the arcade's lean-to; the low back block's
// hipped roof (not seen). Each slope is a slab with the tiles' rolls running down it; a cornice on small
// blocks under the eaves of the gabled blocks (22).
import { Boxes, pitchedRoof } from "../../kit/plan.js";
import {
  ARC_E, ARC_N, ARC_ROOF_HIGH, ARC_TOP, A_END, A_PITCH, A_RIDGE, BACK_EAVE, BACK_RISE, DEPTH, DEPTH_E, EAVE, LEN,
  MAIN_E, MAIN_PITCH, NOTCH, U, faceOf, plateOn, slope,
  RENDER as WALL, TILES as TILE,
} from "./common.js";

/** The slabs' thickness, the eaves' overhang, the roof's top over the walls' line, the rolls' spacing. */
const T = 0.15, OVER = 0.45, LIFT = 0.17, ROLL = 0.3;

/** A slope from the ridge (c0, y0) to the eave (c1, y1) across a ridge along `axis`, from l0 to l1 along it,
 * with the rolls of the tiles on it. */
function tiled(b, axis, top, eave, l0, l1) {
  slope(b, TILE, axis, top, eave, l0, l1, T);
  const n = Math.floor((l1 - l0) / ROLL);
  for (let k = 0; k < n; k++) {
    const l = l0 + (l1 - l0) * ((k + 0.5) / n);
    slope(b, TILE, axis, [top[0], top[1] + 0.045], [eave[0], eave[1] + 0.045], l - 0.05, l + 0.05, 0.08);
  }
}

/** A cornice on small blocks along a wall from s0 to s1, its top at y (22, 23). */
export function cornice(bx, m, f, s0, s1, y) {
  bx.add(m, f.p, f, s0, s1, -0.05, 0.13, y - 0.2, y);
  for (let s = s0 + 0.12; s < s1 - 0.08; s += 0.2) bx.add(m, f.p, f, s, s + 0.08, -0.05, 0.08, y - 0.3, y - 0.2);
}

export function roofs(b) {
  const bx = new Boxes();
  // the main block: ridge along w over the block's middle
  const mid = (ARC_E + MAIN_E) / 2, half = (MAIN_E - ARC_E) / 2, tm = Math.tan(MAIN_PITCH);
  const rM = EAVE + LIFT + half * tm, eM = EAVE + LIFT - OVER * tm;
  for (const side of [-1, 1]) tiled(b, "w", [mid, rM], [mid + side * (half + OVER), eM], -DEPTH - 0.3, 0.3);
  bx.box(TILE, mid - 0.14, mid + 0.14, rM - 0.1, rM + 0.16, -DEPTH - 0.3, 0.3);

  // the tall gabled block: ridge along u, from beyond its west gable to its plain east gable over the main roof
  const hA = (ARC_N + DEPTH) / 2, ta = Math.tan(A_PITCH);           // half its depth, 2.41 m
  const rA = EAVE + LIFT + hA * ta, eA = EAVE + LIFT - OVER * ta;
  for (const w of [ARC_N + OVER, -DEPTH - OVER]) tiled(b, "u", [A_RIDGE, rA], [w, eA], -0.3, A_END + 0.25);
  bx.box(TILE, -0.3, A_END + 0.25, rA - 0.1, rA + 0.16, A_RIDGE - 0.14, A_RIDGE + 0.14);
  plateOn(b, WALL, faceOf([A_END, ARC_N], [A_END, -DEPTH]), [[0, EAVE], [2 * hA, EAVE], [hA, rA - LIFT]], -0.3, 0);

  // the arcade's lean-to, rising east to the main block's west wall
  const k = (ARC_ROOF_HIGH + 0.03 + T - (ARC_TOP + LIFT)) / ARC_E, y0 = ARC_TOP + LIFT;
  tiled(b, "w", [ARC_E + 0.1, y0 + (ARC_E + 0.1) * k], [-OVER, y0 - OVER * k], ARC_N - 0.05, 0.3);

  // the cornices under the eaves: the main block's west wall over the arcade, the gabled block's long walls,
  // and the arcade's front
  cornice(bx, WALL, faceOf([ARC_E, ARC_N], [ARC_E, 0]), 0, -ARC_N, EAVE - 0.02);
  cornice(bx, WALL, faceOf([MAIN_E, 0], [MAIN_E, -DEPTH]), 0, -U.front, EAVE - 0.02);
  cornice(bx, WALL, faceOf([0, ARC_N], [ARC_E, ARC_N]), 0, ARC_E, EAVE - 0.02);
  cornice(bx, WALL, faceOf([MAIN_E, -DEPTH], [0, -DEPTH]), MAIN_E - A_END - 0.1, MAIN_E, EAVE - 0.02);
  cornice(bx, WALL, faceOf([0, ARC_N], [0, 0]), -0.12, -ARC_N + 0.12, ARC_TOP - 0.02);

  // the low back block (no photograph): hipped, at the gabled blocks' pitch of tile
  pitchedRoof(bx, TILE, [[NOTCH, -DEPTH_E], [NOTCH, -DEPTH], [LEN, -DEPTH], [LEN, -DEPTH_E]], BACK_EAVE + 0.02, BACK_RISE, { over: 0.4 });
  bx.flush(b);
}
