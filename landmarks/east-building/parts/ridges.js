// The ridges on the tiles (101, 168): a dark band along each ridge with an ornament at its free ends, a band
// of tiles down each hip, and one along each edge of the high roof over its gable walls.
// The ornaments are drawn as plain blocks: their real form (a fish-tailed beast) is not drawn.
import { Boxes } from "../../kit/plan.js";
import { EAVE, HIGH_RIDGE, HIP, LENGTH, ORNAMENT, RIDGE, RIDGE_BAND, RIDGE_D, VERGE, at } from "./common.js";
import { GABLE_N, GABLE_S, HIGH, HIGH_D, NORTH_WING, SKIRT, SOUTH_WING } from "./roof.js";
import { solid } from "./shapes.js";

// the ridges and their ornaments are darker than the tiles (101); the hips and edges are tiles
const DARK = "screenBlack", TILE = "roofDark";

/** A band from one point [s, d, y] to another: `half` wide each side of the line, from h0 to h1 above it. */
function band(bx, p, q, half, h0, h1, material = TILE) {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const n = [(-(q[1] - p[1]) / l) * half, ((q[0] - p[0]) / l) * half];
  const foot = [[p[0] - n[0], p[1] - n[1], p[2] + h0], [p[0] + n[0], p[1] + n[1], p[2] + h0], [q[0] + n[0], q[1] + n[1], q[2] + h0], [q[0] - n[0], q[1] - n[1], q[2] + h0]].map((v) => at(...v));
  solid(bx, material, foot, foot.map((v) => [v[0], v[1] + h1 - h0, v[2]]));
}

/** A ridge's band from s0 to s1 at depth d, its top at y, and an ornament at each end named in `ends`. */
function ridge(bx, s0, s1, d, y, ends) {
  band(bx, [s0, d, y], [s1, d, y], 0.16, -RIDGE_BAND - 0.1, 0, DARK);
  for (const [s, dir] of ends) {
    // a foot on the ridge's end, and a taller block on it that leans to the ridge's middle
    band(bx, [s - dir * 0.3, d, y], [s + dir * 0.85, d, y], 0.22, -RIDGE_BAND - 0.15, 0.5, DARK);
    band(bx, [s - dir * 0.15, d, y], [s + dir * 0.7, d, y], 0.19, 0.45, ORNAMENT, DARK);
    // its tail curls out over the ridge's end near the top (168: the ornament is about as wide as it is tall)
    band(bx, [s - dir * 0.45, d, y], [s - dir * 0.1, d, y], 0.15, ORNAMENT - 0.5, ORNAMENT - 0.12, DARK);
  }
}

export function ridges(b) {
  const bx = new Boxes();
  // the two lower ridges, each from its hip to the middle roof's edge
  const edge = VERGE + 0.04;
  ridge(bx, HIP, GABLE_N - edge, RIDGE_D, RIDGE, [[HIP, 1]]);
  ridge(bx, GABLE_S + edge, LENGTH - HIP, RIDGE_D, RIDGE, [[LENGTH - HIP, -1]]);
  // the high roof's ridge, from gable to gable
  ridge(bx, GABLE_N - VERGE, GABLE_S + VERGE, HIGH_D, HIGH_RIDGE, [[GABLE_N - VERGE + 0.3, 1], [GABLE_S + VERGE - 0.3, -1]]);
  // the hips of the two wings
  for (const [L, s] of [[NORTH_WING, "s0"], [SOUTH_WING, "s1"]])
    for (const d of ["d0", "d1"])
      for (let k = 0; k + 1 < L.length; k++) band(bx, [L[k][s], L[k][d], L[k].y], [L[k + 1][s], L[k + 1][d], L[k + 1].y], 0.15, -0.03, 0.28);
  // and of the small roof at the back
  band(bx, [SKIRT.s0, SKIRT.d1, EAVE], [GABLE_N, SKIRT.d1 - (GABLE_N - SKIRT.s0), EAVE + SKIRT.rise], 0.15, -0.03, 0.28);
  // the high roof's two edges: on the west only above the lower roofs, on the east all the way down
  for (const s of [GABLE_N - 0.05, GABLE_S + 0.05])
    for (let k = 0; k + 1 < HIGH.length; k++) {
      const [a, c] = [HIGH[k], HIGH[k + 1]];
      if (k + 2 === HIGH.length) band(bx, [s, a.d0, a.y], [s, c.d0, c.y], 0.25, -0.2, 0.25);
      band(bx, [s, a.d1, a.y], [s, c.d1, c.y], 0.25, -0.2, 0.25);
    }
  bx.flush(b);
}
