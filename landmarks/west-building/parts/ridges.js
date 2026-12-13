// The ridges on the tiles (p91, 254, 252): a dark band along each ridge with an ornament at its free ends, a
// band of tiles down each hip and each edge of a gable, and a low band along the foot of each 歇山 gable.
// The ornaments are drawn as plain blocks: their real form (a beast with a curled tail) is not drawn.
import { Boxes } from "../../kit/plan.js";
import { GABLE_LEVEL, HIGH_RIDGE, LENGTH, ORNAMENT, RIDGE, RIDGE_BAND, at } from "./common.js";
import { G, GN, GS, HIGH_BACK, HIGH_D, HIGH_FRONT, MID, VERGE, WING } from "./roof.js";
import { solid } from "./shapes.js";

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
    band(bx, [s - dir * 0.3, d, y], [s + dir * 0.85, d, y], 0.22, -RIDGE_BAND - 0.15, 0.45, DARK);
    band(bx, [s - dir * 0.15, d, y], [s + dir * 0.7, d, y], 0.19, 0.4, ORNAMENT, DARK);
    band(bx, [s - dir * 0.45, d, y], [s - dir * 0.1, d, y], 0.15, ORNAMENT - 0.5, ORNAMENT - 0.12, DARK);
  }
}

export function ridges(b) {
  const bx = new Boxes();
  // the two lower ridges, each from its 歇山 gable to the high roof's edge, an ornament at the gable end
  ridge(bx, G - 0.22, GN - VERGE - 0.04, MID, RIDGE, [[G + 0.25, 1]]);
  ridge(bx, GS + VERGE + 0.04, LENGTH - G + 0.22, MID, RIDGE, [[LENGTH - G - 0.25, -1]]);
  // the high roof's ridge, from gable to gable
  ridge(bx, GN - VERGE, GS + VERGE, HIGH_D, HIGH_RIDGE, [[GN - VERGE + 0.3, 1], [GS + VERGE - 0.3, -1]]);

  for (const [end, sign] of [[(l) => l.e, 1], [(l) => LENGTH - l.e, -1]]) {
    for (const d of ["d0", "d1"]) {
      // the hips, from the eave's corner up to the gable's foot
      for (let k = 0; k < GABLE_LEVEL; k++) band(bx, [end(WING[k]), WING[k][d], WING[k].y], [end(WING[k + 1]), WING[k + 1][d], WING[k + 1].y], 0.15, -0.03, 0.28);
      // the gable's edges, from its foot up to the ridge
      for (let k = GABLE_LEVEL; k + 1 < WING.length; k++) band(bx, [end(WING[k]) + sign * 0.05, WING[k][d], WING[k].y], [end(WING[k + 1]) + sign * 0.05, WING[k + 1][d], WING[k + 1].y], 0.15, -0.05, 0.3);
    }
    // the hips' tips turn up past the eave's corners (p91, 252, 254)
    for (const d of ["d0", "d1"]) {
      const c = WING[0], out = d === "d0" ? -1 : 1;
      band(bx, [end(c) + 0.3 * sign, c[d] - 0.3 * out, c.y], [end(c) - 0.55 * sign, c[d] + 0.55 * out, c.y + 0.5], 0.15, -0.03, 0.28);
    }
    // a low band along the gable's foot, on the top of the hip
    const g = WING[GABLE_LEVEL];
    band(bx, [end(g) + sign * 0.2, g.d0 + 0.25, g.y], [end(g) + sign * 0.2, g.d1 - 0.25, g.y], 0.2, -0.1, 0.3);
  }
  // the high roof's two edges: on the east only above the lower ridges, on the west all the way down
  for (const s of [GN - VERGE + 0.1, GS + VERGE - 0.1]) {
    const [a, c] = HIGH_FRONT.slice(-2);
    band(bx, [s, a.d, a.y], [s, c.d, c.y], 0.22, -0.15, 0.25);
    for (let k = 0; k + 1 < HIGH_BACK.length; k++) band(bx, [s, HIGH_BACK[k].d, HIGH_BACK[k].y], [s, HIGH_BACK[k + 1].d, HIGH_BACK[k + 1].y], 0.22, -0.15, 0.25);
  }
  bx.flush(b);
}
