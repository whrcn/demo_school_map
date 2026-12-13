// The ridges on the tiles (063, 066, 065, 067): a dark band along each ridge with a tall ornament at its free
// ends, a band of tiles down each hip and each edge of a gable, a low band along the foot of each 歇山 gable, and
// a band down each corner of the middle block's lower eave. 065 and 067 show an ornament close: a beast's head
// biting the ridge under a curled tail, as tall as a man. It is drawn as plain blocks, not its form.
import { Boxes } from "../../kit/plan.js";
import { EAVE, GABLE_LEVEL, ORNAMENT, RIDGE_BAND, at } from "./common.js";
import { ROOFS, SKIRTS, levels } from "./roof.js";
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
  band(bx, [s0, d, y], [s1, d, y], 0.17, -RIDGE_BAND - 0.1, 0, DARK);
  for (const [s, dir] of ends) {
    band(bx, [s - dir * 0.3, d, y], [s + dir * 0.9, d, y], 0.24, -RIDGE_BAND - 0.15, 0.45, DARK);
    band(bx, [s - dir * 0.15, d, y], [s + dir * 0.75, d, y], 0.2, 0.4, ORNAMENT, DARK);
    band(bx, [s - dir * 0.5, d, y], [s - dir * 0.1, d, y], 0.16, ORNAMENT - 0.55, ORNAMENT - 0.12, DARK);
  }
}

export function ridges(b) {
  const bx = new Boxes();
  for (const R of Object.values(ROOFS)) {
    const L = levels(R), mid = (R.d0 + R.d1) / 2, g = L[GABLE_LEVEL];
    const ends = [];
    let s0 = R.start, s1 = R.end;
    if (R.start === "gable") { s0 = g.e0 - 0.22; ends.push([g.e0 + 0.25, 1]); }
    if (R.end === "gable") { s1 = g.e1 + 0.22; ends.push([g.e1 - 0.25, -1]); }
    ridge(bx, s0, s1, mid, R.ridge, ends);
    for (const [end, sign] of [["e0", 1], ["e1", -1]]) {
      if ((end === "e0" ? R.start : R.end) !== "gable") continue;
      for (const d of ["f", "b"]) {
        // the hips, from the eave's corner up to the gable's foot, and the gable's edges on up to the ridge
        for (let k = 0; k < GABLE_LEVEL; k++) band(bx, [L[k][end], L[k][d], L[k].y], [L[k + 1][end], L[k + 1][d], L[k + 1].y], 0.15, -0.03, 0.28);
        for (let k = GABLE_LEVEL; k + 1 < L.length; k++) band(bx, [L[k][end] + sign * 0.05, L[k][d], L[k].y], [L[k + 1][end] + sign * 0.05, L[k + 1][d], L[k + 1].y], 0.15, -0.05, 0.3);
        // the hip's tip turns up past the eave's corner
        const c = L[0], out = d === "f" ? -1 : 1;
        band(bx, [c[end] + 0.3 * sign, c[d] - 0.3 * out, c.y], [c[end] - 0.55 * sign, c[d] + 0.55 * out, c.y + 0.5], 0.15, -0.03, 0.28);
      }
      // a low band along the gable's foot, on the top of the hip
      band(bx, [g[end] + sign * 0.2, g.f + 0.25, g.y], [g[end] + sign * 0.2, g.b - 0.25, g.y], 0.2, -0.1, 0.3);
    }
  }
  // the lower eave's corners: a band down each, from the wall to the eave's corner, turning up at its tip
  for (const k of SKIRTS) {
    if (k.axis !== 0) continue;
    const [lo, mid, hi] = k.rows;
    for (const i of [0, 1]) {
      band(bx, hi[i], mid[i], 0.14, -0.03, 0.25);
      band(bx, mid[i], lo[i], 0.14, -0.03, 0.25);
      const tip = [lo[i][0] + (lo[i][0] - hi[i][0]) * 0.3, lo[i][1] + (lo[i][1] - hi[i][1]) * 0.3, EAVE + 0.4];
      band(bx, lo[i], tip, 0.14, -0.03, 0.25);
    }
  }
  bx.flush(b);
}
