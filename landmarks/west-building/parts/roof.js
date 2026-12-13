// The roof: dark grey clay tiles in rows of round tiles (252, 254, p91). One eave all round, about 1 m out.
// A lower roof over each wing, its outer end 歇山: a hip from the eave up to about a third of the roof's height,
// then an upright red gable to the ridge (252 shows one end; the other is drawn the same). In the middle, over
// the door, a higher roof between two upright gable walls (p91, 254): on the east its slope is the wings' slope
// as far up as their ridges, then rises on to its own ridge. The ridges stand in the middle of the building's
// depth; the high ridge stands 2.7 m further back. The back (west) slopes are drawn after the front: none is
// seen, and the high roof's back slope goes straight from the eave to its ridge (assumed).
import { Boxes } from "../../kit/plan.js";
import {
  AXIS, DEPTH, EAVE, GABLE_LEVEL, HIGH_HALF, HIGH_RIDGE, HIGH_SLOPE, LENGTH, OVER, PROFILE, RIB, RIDGE, RIDGE_BAND,
  T, W, WALL_TOP, at, sbox,
} from "./common.js";
import { face, up } from "./shapes.js";

const TILE = "roofDark", BRICK = "brickGrey", RED = "frameRed";
export const MID = DEPTH / 2;                  // d of the lower ridges
const RUN = MID + OVER, RISE = RIDGE - RIDGE_BAND - EAVE;
export const VERGE = 0.25;                     // the high roof stands this far over its gable walls (assumed)
/** s of the high roof's two gable walls. */
export const GN = AXIS - HIGH_HALF, GS = AXIS + HIGH_HALF;
/** d of the high roof's ridge, and the top of its tiles. */
export const HIGH_D = MID + (HIGH_RIDGE - RIDGE) / HIGH_SLOPE;
const HIGH_TOP = HIGH_RIDGE - RIDGE_BAND;
const QG = PROFILE[GABLE_LEVEL][0];
/** s of the north 歇山 gable (the south one stands at LENGTH - G). p91: the lower ridges' ornaments about 4 m
 * in from the end walls. */
export const G = -OVER + QG * RUN;

/** The lower roofs at each level of PROFILE: { y, d0, d1, e }. d0, d1: the east and west slopes. e: how far the
 * north end stands along s (the south end at LENGTH - e): the hip draws in, then the gable stands upright. */
export const WING = PROFILE.map(([q, r]) => ({ y: EAVE + r * RISE, d0: -OVER + q * RUN, d1: DEPTH + OVER - q * RUN, e: -OVER + Math.min(q, QG) * RUN }));
/** The high roof's east slope (the wings' levels, then its ridge) and its west slope (from the back eave). */
export const HIGH_FRONT = [...WING.map((l) => ({ y: l.y, d: l.d0 })), { y: HIGH_TOP, d: HIGH_D }];
export const HIGH_BACK = PROFILE.map(([q, r]) => ({ y: EAVE + r * (HIGH_TOP - EAVE), d: DEPTH + OVER - q * (DEPTH + OVER - HIGH_D) }));

/** One slope (after 东大楼's): `rows` gives its two ends [s, d, y] at each level, eave first, the end with the
 * smaller s (or d) first. `axis`: 0 when the eave runs along s (an east or west slope), 1 when it runs along d
 * (an end slope). Draws the tiles' face and the rows of round tiles. */
function slope(bx, rows, axis) {
  const o = 1 - axis, w = 0.07, h = 0.06;
  const pt = (u, v, y) => (axis === 0 ? at(u, v, y) : at(v, u, y));
  const side = axis === 0 ? [T[0], 0, T[1]] : [W[0], 0, W[1]];
  for (let k = 0; k + 1 < rows.length; k++) {
    const [aL, bL] = rows[k], [aU, bU] = rows[k + 1];
    const corners = [at(...aL), at(...bL), at(...bU), at(...aU)];
    if (Math.abs(aU[axis] - bU[axis]) < 1e-6) corners.pop();
    up(bx, TILE, corners);
    for (let u = Math.ceil((aL[axis] + 0.1) / RIB) * RIB; u < bL[axis] - 0.1; u += RIB) {
      let top = 1;
      if (aU[axis] > aL[axis] + 1e-6) top = Math.min(top, (u - aL[axis]) / (aU[axis] - aL[axis]));
      if (bU[axis] < bL[axis] - 1e-6) top = Math.min(top, (bL[axis] - u) / (bL[axis] - bU[axis]));
      if (top < 0.03) continue;
      const v0 = aL[o], y0 = aL[2], v1 = aL[o] + top * (aU[o] - aL[o]), y1 = aL[2] + top * (aU[2] - aL[2]);
      const f = [pt(u - w, v0, y0), pt(u + w, v0, y0), pt(u + w, v1, y1), pt(u - w, v1, y1)];
      const t = f.map((p) => [p[0], p[1] + h, p[2]]);
      up(bx, TILE, t);
      face(bx, TILE, [f[1], f[2], t[2], t[1]], side);
      face(bx, TILE, [f[0], f[3], t[3], t[0]], side.map((x) => -x));
      if (k === 0) face(bx, TILE, [f[0], f[1], t[1], t[0]], [f[0][0] - f[3][0], 0, f[0][2] - f[3][2]]);
    }
  }
}

/** An upright face at s, facing `toward`, under the line [[d, y], ...] and down to `foot`, in strips. */
function gableWall(bx, material, s, toward, line, foot) {
  for (let j = 0; j + 1 < line.length; j++) {
    const [d0, h0] = line[j], [d1, h1] = line[j + 1];
    if (Math.abs(d1 - d0) < 1e-6) continue;
    face(bx, material, [at(s, d0, foot), at(s, d1, foot), at(s, d1, h1 - 0.04), at(s, d0, h0 - 0.04)], toward);
  }
}

export function roof(b) {
  const bx = new Boxes();
  // the eaves: a flat slab from the walls' top out to the eaves' edge
  sbox(bx, TILE, -OVER, LENGTH + OVER, -OVER, DEPTH + OVER, WALL_TOP - 0.04, EAVE);

  // the two wings: east and west slopes up to the high roof's gable walls, and the hipped part of the 歇山 end
  const N = (l) => l.e, S = (l) => LENGTH - l.e;
  for (const d of ["d0", "d1"]) {
    slope(bx, WING.map((l) => [[N(l), l[d], l.y], [GN, l[d], l.y]]), 0);
    slope(bx, WING.map((l) => [[GS, l[d], l.y], [S(l), l[d], l.y]]), 0);
  }
  const hip = WING.slice(0, GABLE_LEVEL + 1);
  slope(bx, hip.map((l) => [[N(l), l.d0, l.y], [N(l), l.d1, l.y]]), 1);
  slope(bx, hip.map((l) => [[S(l), l.d0, l.y], [S(l), l.d1, l.y]]), 1);

  // the 歇山 gables: red, upright, a little inside the slopes' ends (252), from the hip's top to the ridge
  const top = WING.slice(GABLE_LEVEL);
  const outline = [...top.map((l) => [l.d0, l.y]), ...[...top].reverse().slice(1).map((l) => [l.d1, l.y])];
  const yg = top[0].y - 0.02;
  for (const [s, dir] of [[G + 0.12, -1], [LENGTH - G - 0.12, 1]]) {
    const c = at(s, MID, yg), toward = [dir * T[0], 0, dir * T[1]];
    for (let j = 0; j + 1 < outline.length; j++) {
      const [d0, y0] = outline[j], [d1, y1] = outline[j + 1];
      face(bx, RED, [c, at(s, d0, j === 0 ? yg : y0 - 0.05), at(s, d1, j + 2 === outline.length ? yg : y1 - 0.05)], toward);
    }
  }

  // the high roof: its two slopes between and a little over its gable walls
  slope(bx, HIGH_FRONT.map((l) => [[GN - VERGE, l.d, l.y], [GS + VERGE, l.d, l.y]]), 0);
  slope(bx, HIGH_BACK.map((l) => [[GN - VERGE, l.d, l.y], [GS + VERGE, l.d, l.y]]), 0);
  // its gable walls, in the walls' brick, from under the lower roofs up to just under its tiles
  const line = [...HIGH_FRONT.map((l) => [l.d, l.y]), ...[...HIGH_BACK].reverse().slice(1).map((l) => [l.d, l.y])];
  gableWall(bx, BRICK, GN, [-T[0], 0, -T[1]], line, EAVE - 0.1);
  gableWall(bx, BRICK, GS, [T[0], 0, T[1]], line, EAVE - 0.1);
  bx.flush(b);
}
