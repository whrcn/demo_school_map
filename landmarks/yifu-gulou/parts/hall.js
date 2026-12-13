// The hall: C's north block (x -5.3 to 25.7, 31 m by 18 m). 204 and 205 show only its south-east corner: blank pale
// walls in facets, the corner between the south and east faces cut off, the top low there (9 m) and climbing away
// from the entrance block; 203 a blank wall of it with the university's shield (not drawn). Drawn: blank walls, the
// south-east corner cut 3 m, a roof rising in one slope to the west wall (13.5 m there, assumed: the photographs show
// neither the roof nor the west and north walls). OpenStreetMap's outline is a plain rectangle here: coarse.
import { Boxes, FOOT, HALL_TOP, orient, prism } from "./common.js";

/** The hall's plan: from the south-west corner (where the low part's walls meet it) round by the cut corner. */
export const HALL = [[-5.2, -56.5], [22.7, -56.5], [25.7, -59.5], [25.6, -74.5], [-5.3, -74.3]];
const Y0 = HALL_TOP(25.7) - 0.3;

/** A face of points [x, y, z] turned to face `out` ([x, z]) or up. */
function face(x, m, pts, out) {
  let q = pts;
  const u = q[1].map((v, i) => v - q[0][i]), w = q[2].map((v, i) => v - q[0][i]);
  const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  const dot = out ? n[0] * out[0] + n[2] * out[1] : n[1];
  if (dot < 0) q = [...q].reverse();
  if (q.length === 4) x.quad(m, ...q);
  else x.tri(m, ...q);
}

export function hall(b) {
  const ring = orient(HALL);
  prism(b, ring, FOOT, Y0, "paint");
  const x = new Boxes();
  // the walls over Y0 up to the sloping top, each facing out
  for (let k = 0; k < ring.length; k++) {
    const p = ring[k], q = ring[(k + 1) % ring.length];
    const hp = HALL_TOP(p[0]), hq = HALL_TOP(q[0]);
    if (Math.max(hp, hq) - Y0 < 0.02) continue;
    const t = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...t);
    face(x, "paint", [[p[0], Y0, p[1]], [q[0], Y0, q[1]], [q[0], hq, q[1]], [p[0], hp, p[1]]], [-t[1] / l, t[0] / l]);
  }
  // the roof: a fan of triangles from the first corner, each turned up
  const top = ring.map(([px, pz]) => [px, HALL_TOP(px), pz]);
  for (let k = 1; k + 1 < top.length; k++) face(x, "roofGrey", [top[0], top[k], top[k + 1]], null);
  x.flush(b);
}
