// The roof: dark grey clay tiles (101). One eave all round. A lower roof over each wing, hipped at its outer
// end, and a higher roof in the middle between two upright gable walls (101, 168). The west slope is one
// surface for the whole front: the high roof goes on up it to its higher ridge. Rows of round tiles run down
// every slope (168).
// The high roof stands over the door, as the photographs show. The outline's middle block stands 1.9 m north
// of that, so at the back the two do not match: a small plain roof covers the part of the block north of the
// high roof, and the high roof stands out over the block's south wall. No reference shows the back.
import { Boxes } from "../../kit/plan.js";
import {
  AXIS, DEPTH_MIDDLE, DEPTH_NORTH, DEPTH_SOUTH, E, EAVE, HIGH_HALF, HIGH_RIDGE, HIGH_SLOPE, HIP, LENGTH, NORTH_END, OVER, PROFILE, RIB,
  RIDGE, RIDGE_BAND, RIDGE_D, RING, SKIRT_SLOPE, SOUTH_START, T, VERGE, WALL_TOP, at,
} from "./common.js";
import { face, up } from "./shapes.js";

const TILE = "roofDark", BRICK = "brickGrey";
// the tiles of two slopes meet under the ridge's band
const RUN = RIDGE_D + OVER, RISE = RIDGE - RIDGE_BAND - EAVE;
const HIGH_RUN = RUN + (HIGH_RIDGE - RIDGE) / HIGH_SLOPE;
/** d of the high roof's ridge. */
export const HIGH_D = -OVER + HIGH_RUN;
/** s of the high roof's two gable walls. */
export const GABLE_N = AXIS - HIGH_HALF, GABLE_S = AXIS + HIGH_HALF;

/** A wing's roof at each level of PROFILE: its height and the rectangle it has shrunk to, { y, s0, s1, d0, d1 }.
 * `north`, `south`: whether that end is hipped (it draws in) or cut off upright (it meets a gable wall). */
function wingLevels(depth, s0, s1, north, south) {
  return PROFILE.map(([q, r]) => ({
    y: EAVE + r * RISE,
    s0: north ? s0 - OVER + q * (HIP + OVER) : s0,
    s1: south ? s1 + OVER - q * (HIP + OVER) : s1,
    d0: -OVER + q * RUN,
    d1: depth + OVER - q * (depth + OVER - RIDGE_D),
  }));
}
export const NORTH_WING = wingLevels(DEPTH_NORTH, 0, GABLE_N, true, false);
export const SOUTH_WING = wingLevels(DEPTH_SOUTH, GABLE_S, LENGTH, false, true);
/** The high roof at each level: the lower roofs' levels, then its own ridge. */
export const HIGH = [...PROFILE.map(([q, r]) => [q * RUN, EAVE + r * RISE]), [HIGH_RUN, HIGH_RIDGE - RIDGE_BAND]].map(([v, y]) => ({
  y,
  s0: GABLE_N - VERGE,
  s1: GABLE_S + VERGE,
  d0: -OVER + v,
  d1: DEPTH_MIDDLE + OVER - (v / HIGH_RUN) * (DEPTH_MIDDLE + OVER - HIGH_D),
}));
/** The small roof north of the high roof at the back: its eave's north-east corner and its top against the gable. */
export const SKIRT = { s0: NORTH_END - OVER, d1: DEPTH_MIDDLE + OVER, rise: (GABLE_N - NORTH_END + OVER) * SKIRT_SLOPE };

/** One slope: `rows` gives its two ends [s, d, y] at each level, eave first, the end with the smaller s (or d)
 * first. `axis`: 0 when the eave runs along s (a west or east slope), 1 when it runs along d (an end slope).
 * Draws the tiles' face and the rows of round tiles. */
function slope(bx, rows, axis) {
  const o = 1 - axis, w = 0.07, h = 0.06;
  const pt = (u, v, y) => (axis === 0 ? at(u, v, y) : at(v, u, y));
  const side = axis === 0 ? [T[0], 0, T[1]] : [E[0], 0, E[1]];
  for (let k = 0; k + 1 < rows.length; k++) {
    const [aL, bL] = rows[k], [aU, bU] = rows[k + 1];
    const corners = [at(...aL), at(...bL), at(...bU), at(...aU)];
    if (Math.abs(aU[axis] - bU[axis]) < 1e-6) corners.pop();
    up(bx, TILE, corners);
    // the rows of round tiles: on a grid along the eave, each from this strip's foot up to its top or to the hip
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

/** The high roof's east slope: its height at depth d. */
function highEast(d) {
  for (let k = 0; k + 1 < HIGH.length; k++) {
    const [a, c] = [HIGH[k], HIGH[k + 1]];
    if (d >= c.d1) return a.y + ((a.d1 - d) / (a.d1 - c.d1)) * (c.y - a.y);
  }
  return HIGH.at(-1).y;
}

export function roof(b) {
  const bx = new Boxes();
  const west = [-T[1], T[0]];
  /** A box in the building's own frame: s along the west front, d into the building. */
  const slab = (s0, s1, d0, d1, y0, y1) => bx.add(TILE, RING[0], { t: T, n: west }, s0, s1, -d1, -d0, y0, y1);
  // the eaves: a flat slab from the walls out to the eaves' edge. None on the middle block's south wall,
  // which goes up as a gable wall.
  const y0 = WALL_TOP - 0.04;
  slab(-OVER, NORTH_END + 0.05, -OVER, DEPTH_NORTH + OVER, y0, EAVE);
  slab(SOUTH_START - 0.05, LENGTH + OVER, -OVER, DEPTH_SOUTH + OVER, y0, EAVE);
  slab(NORTH_END - OVER, SOUTH_START - 0.04, -OVER, DEPTH_MIDDLE - 0.05, y0, EAVE);
  slab(NORTH_END - OVER, GABLE_S + VERGE, DEPTH_MIDDLE - 0.1, DEPTH_MIDDLE + OVER, y0, EAVE);

  // the two wings: west and east slopes and the hipped end. The west slope stops where the high roof's begins.
  for (const [L, north] of [[NORTH_WING, true], [SOUTH_WING, false]]) {
    const cut = north ? { s1: GABLE_N - VERGE } : { s0: GABLE_S + VERGE };
    slope(bx, L.map((l) => [[cut.s0 ?? l.s0, l.d0, l.y], [cut.s1 ?? l.s1, l.d0, l.y]]), 0);
    slope(bx, L.map((l) => [[l.s0, l.d1, l.y], [l.s1, l.d1, l.y]]), 0);
    const s = north ? "s0" : "s1";
    slope(bx, L.map((l) => [[l[s], l.d0, l.y], [l[s], l.d1, l.y]]), 1);
  }
  // the high roof: two slopes between its gable walls
  slope(bx, HIGH.map((l) => [[l.s0, l.d0, l.y], [l.s1, l.d0, l.y]]), 0);
  slope(bx, HIGH.map((l) => [[l.s0, l.d1, l.y], [l.s1, l.d1, l.y]]), 0);

  // the small roof over the middle block north of the high roof: a slope down to the north and a hip to the east.
  // Its west end goes in under the north wing's east slope.
  const k = SKIRT, top = EAVE + k.rise, in1 = k.d1 - k.rise / SKIRT_SLOPE, in0 = RIDGE_D + 5;
  slope(bx, [[[k.s0, in0, EAVE], [k.s0, k.d1, EAVE]], [[GABLE_N, in0, top], [GABLE_N, in1, top]]], 1);
  slope(bx, [[[k.s0, k.d1, EAVE], [GABLE_N, k.d1, EAVE]], [[GABLE_N, in1, top], [GABLE_N, in1, top]]], 0);

  // the high roof's two gable walls, in the walls' brick, up to just under the tiles
  const north = [-T[0], 0, -T[1]], south = [T[0], 0, T[1]], east = [E[0], 0, E[1]];
  const line = [...HIGH.map((l) => [l.d0, l.y]), ...[...HIGH].reverse().slice(1).map((l) => [l.d1, l.y])];
  const gable = (s, toward, from, to, foot) => {
    for (let j = 0; j + 1 < line.length; j++) {
      const [d0, h0] = line[j], [d1, h1] = line[j + 1];
      const a = Math.max(d0, from), c = Math.min(d1, to);
      if (c <= a) continue;
      const h = (d) => h0 + ((d - d0) / (d1 - d0)) * (h1 - h0) - 0.04;
      face(bx, BRICK, [at(s, a, foot), at(s, c, foot), at(s, c, h(c)), at(s, a, h(a))], toward);
    }
  };
  gable(GABLE_N, north, -OVER, DEPTH_MIDDLE + OVER, EAVE - 0.1);
  // the south one stands over the south wing as far as that wing's east eave, then steps in onto the middle
  // block's south wall: the high roof stands out over that wall
  const step = DEPTH_SOUTH + OVER + 0.04;
  gable(GABLE_S, south, -OVER, step, EAVE - 0.1);
  gable(SOUTH_START, south, step, DEPTH_MIDDLE + 0.02, WALL_TOP - 0.3);
  face(bx, BRICK, [at(SOUTH_START, step, EAVE - 0.1), at(GABLE_S, step, EAVE - 0.1), at(GABLE_S, step, highEast(step) - 0.04), at(SOUTH_START, step, highEast(step) - 0.04)], east);
  // the underside of the tiles where they stand out there
  for (let j = 0; j + 1 < HIGH.length; j++) {
    const a = Math.min(HIGH[j].d1, DEPTH_MIDDLE + OVER), c = Math.max(HIGH[j + 1].d1, step);
    if (a <= c) continue;
    face(bx, TILE, [at(SOUTH_START, a, highEast(a) - 0.06), at(GABLE_S + 0.1, a, highEast(a) - 0.06), at(GABLE_S + 0.1, c, highEast(c) - 0.06), at(SOUTH_START, c, highEast(c) - 0.06)], [0, -1, 0]);
  }
  bx.flush(b);
}
