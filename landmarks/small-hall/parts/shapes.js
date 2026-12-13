// The building's own frame and the shapes its parts share. The outline is a rectangle turned 9 degrees on the
// map, so every part is drawn in the rectangle's own axes: s along the long way, out of the east front; c across
// it, to the north; both from the rectangle's centre. `face`, `beam` and `roofSide` are copied from
// ../../great-hall/parts/shapes.js (the same campus, the same kind of tiled roof).
import * as THREE from "three";
import { frameOf } from "../../kit/plan.js";
import { RINGS } from "./common.js";

const ring = RINGS["WAY-187808012"].outer;
const east = frameOf(ring[1], ring[2]);
/** The unit vectors out of the east front (s) and along it to the north (c), on the map's x and z. */
export const S = east.n, C = east.t;
const O = [0, 1].map((k) => ring.reduce((sum, p) => sum + p[k], 0) / ring.length);
const proj = (p, u) => (p[0] - O[0]) * u[0] + (p[1] - O[1]) * u[1];
/** Half the outline's length (s) and half its width (c), as the means of its opposite sides (5.80 and 3.30 m). */
export const HD = (proj(ring[1], S) + proj(ring[2], S) - proj(ring[0], S) - proj(ring[3], S)) / 4;
export const HW = (proj(ring[2], C) + proj(ring[3], C) - proj(ring[0], C) - proj(ring[1], C)) / 4;
/** A point (s, c) of the building's frame on the map's [x, z]. */
export const at2 = (s, c) => [O[0] + s * S[0] + c * C[0], O[1] + s * S[1] + c * C[1]];
/** A point (s, y, c) of the building's frame in the model's [x, y, z]. */
export const at3 = (s, y, c) => [O[0] + s * S[0] + c * C[0], y, O[1] + s * S[1] + c * C[1]];
/** A direction (s, y, c) of the building's frame in the model's. */
export const dir3 = (s, y, c) => [s * S[0] + c * C[0], y, s * S[1] + c * C[1]];
export const UP = [0, 1, 0], DOWN = [0, -1, 0];

/** The four walls as frames for ../../kit/plan.js's Boxes and for `panel`: each from its start corner p, along t,
 * outward n (t, y, n right-handed), l long. u along a wall, from p. */
const wall = (s, c, ts, tc, l) => {
  const t = [ts * S[0] + tc * C[0], ts * S[1] + tc * C[1]];
  return { p: at2(s, c), t, n: [-t[1], t[0]], l };
};
export const WALLS = {
  east: wall(HD, -HW, 0, 1, 2 * HW), // u = c + HW
  north: wall(HD, HW, -1, 0, 2 * HD), // u = HD - s
  west: wall(-HD, HW, 0, -1, 2 * HW), // u = HW - c
  south: wall(-HD, -HW, 1, 0, 2 * HD), // u = s + HD
};

/** The pale stone of the surrounds, the cheeks and the drum stones (52: a light grey-white stone). */
export const PALE = "claddingPale";
/** The steps' cheeks and the slab down their middle (52: a light grey granite, darker than the surround). */
export const CHEEK = "renderGrey";
/** The steps and their landing (52: a mid-grey granite, darker than the surround and the cheeks). */
export const STEP = "grey";

/** A flat shape drawn on a wall's frame w (x along it from w.p, y up) and extruded from d0 to d1 out of it. */
export function panel(b, material, w, shape, d0, d1, curveSegments = 14) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: d1 - d0, bevelEnabled: false, curveSegments });
  g.translate(0, 0, d0);
  const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(w.t[0], 0, w.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(w.n[0], 0, w.n[1]));
  m.setPosition(w.p[0], 0, w.p[1]);
  g.applyMatrix4(m);
  b.add(g, material);
}

/** The points of a round-headed opening centred on u = x: w wide, from y0 up to its crown (a half circle over
 * upright jambs), going anticlockwise from its foot on the left. */
export function archPts(x, w, y0, crown, n = 14) {
  const r = w / 2, spring = crown - r, pts = [new THREE.Vector2(x - r, y0), new THREE.Vector2(x + r, y0)];
  for (let k = 0; k <= n; k++) { const a = (Math.PI * k) / n; pts.push(new THREE.Vector2(x + r * Math.cos(a), spring + r * Math.sin(a))); }
  return pts;
}

/** A round-headed band (a surround) round an opening: the opening w wide to its crown, the band `band` wide on
 * its jambs and round its head, both standing on y0. One simple outline, so that its foot is open. */
export function archBand(x, w, y0, crown, band, n = 14) {
  const r = w / 2, R = r + band, spring = crown - r, pts = [];
  pts.push(new THREE.Vector2(x - R, y0), new THREE.Vector2(x - r, y0));
  for (let k = n; k >= 0; k--) { const a = (Math.PI * k) / n; pts.push(new THREE.Vector2(x + r * Math.cos(a), spring + r * Math.sin(a))); }
  pts.push(new THREE.Vector2(x + r, y0), new THREE.Vector2(x + R, y0));
  for (let k = 0; k <= n; k++) { const a = (Math.PI * k) / n; pts.push(new THREE.Vector2(x + R * Math.cos(a), spring + R * Math.sin(a))); }
  return new THREE.Shape(pts);
}

/** A circle of radius r about (x, y), as points (for a hole or a shape). */
export function circlePts(x, y, r, n = 24) {
  return Array.from({ length: n }, (_, k) => new THREE.Vector2(x + r * Math.cos((2 * Math.PI * k) / n), y + r * Math.sin((2 * Math.PI * k) / n)));
}

const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];

/** A flat face of three or four points [x, y, z], turned so that it is seen from the side `hint` points to. */
export function face(bx, material, pts, hint) {
  const p = pts.filter((q, k) => !pts.some((r, j) => j < k && Math.hypot(...sub(q, r)) < 1e-6));
  if (p.length < 3) return;
  let n = cross(sub(p[1], p[0]), sub(p[2], p[0]));
  if (p.length === 4 && Math.hypot(...n) < 1e-9) n = cross(sub(p[2], p[0]), sub(p[3], p[0]));
  const q = dot(n, hint) >= 0 ? p : [...p].reverse();
  if (q.length === 3) bx.tri(material, ...q);
  else bx.quad(material, ...q);
}

/** A beam from A to B, points (s, y, c) of the building's frame: `w` wide across its way on the plan, from h0 to
 * h1 above the line. For ridges, which run level or along a slope. */
export function beam(bx, material, A, B, w, h0, h1) {
  const da = B[0] - A[0], db = B[2] - A[2], l = Math.hypot(da, db);
  const pa = (-db / l) * (w / 2), pb = (da / l) * (w / 2);
  const c = (P, side, h) => at3(P[0] + side * pa, P[1] + h, P[2] + side * pb);
  const a = [c(A, -1, h0), c(A, 1, h0), c(A, 1, h1), c(A, -1, h1)], e = [c(B, -1, h0), c(B, 1, h0), c(B, 1, h1), c(B, -1, h1)];
  const left = dir3(pa, 0, pb), way = dir3(da, B[1] - A[1], db);
  face(bx, material, [a[3], a[2], e[2], e[3]], UP);
  face(bx, material, [a[0], a[1], e[1], e[0]], DOWN);
  face(bx, material, [a[1], a[2], e[2], e[1]], left);
  face(bx, material, [a[0], a[3], e[3], e[0]], left.map((v) => -v));
  face(bx, material, a, way.map((v) => -v));
  face(bx, material, e, way);
}

/**
 * One side of a tiled roof (from ../../great-hall/parts/shapes.js, without the red rafters' ends, which no
 * picture of this building shows): the slope that rises inward from one side of the eaves, with the round tiles'
 * ribs running down it, cut by the hips at its two ends, the tiles' ends along the eaves and the underside of
 * the eaves back to the wall.
 *   e0: the eaves' corner where the side begins (s, c); e: the unit vector along the eaves; i: the one inward;
 *   L: the side's length; y: the eaves' edge; breaks: the distances inward at which the slope changes, from 0;
 *   cap: past this distance inward the side is no longer cut by the hips (a gable stands there); h(u): the
 *   height above the eaves' edge at u inward; lift(s, u): what the turned-up corners add; wall: how far in from
 *   the eaves' edge the wall stands; ends: the same along the side, from its two ends.
 */
export function roofSide(bx, { e0, e, i, L, y, breaks, cap, h, lift = () => 0, wall, ends = wall, material = "roofDark", step = 0.42 }) {
  const pt = (s, u, dy = 0) => at3(e0[0] + s * e[0] + u * i[0], y + h(u) + lift(s, u) + dy, e0[1] + s * e[1] + u * i[1]);
  const out = dir3(-i[0], 0, -i[1]), way = dir3(e[0], 0, e[1]), back = way.map((v) => -v);
  const D = [0, 0.5, 1.1, 1.9, 2.9, 4.2, 6];
  const row = (u) => {
    const lo = Math.min(u, cap), hi = L - lo, k = Math.min(1, (hi - lo) / 13);
    return [...D.map((d) => lo + d * k), ...D.map((d) => hi - d * k).reverse()];
  };
  const rows = breaks.map(row);
  for (let r = 0; r < rows.length - 1; r++) for (let k = 0; k < rows[r].length - 1; k++) {
    face(bx, material, [pt(rows[r][k], breaks[r]), pt(rows[r][k + 1], breaks[r]), pt(rows[r + 1][k + 1], breaks[r + 1]), pt(rows[r + 1][k], breaks[r + 1])], UP);
  }
  // the tiles' ends along the eaves, and the eaves' underside back to the wall
  const fd = 0.16, under = (s) => at3(e0[0] + Math.max(ends, Math.min(L - ends, s)) * e[0] + (wall + 0.1) * i[0], y - 0.3, e0[1] + Math.max(ends, Math.min(L - ends, s)) * e[1] + (wall + 0.1) * i[1]);
  for (let k = 0; k < rows[0].length - 1; k++) {
    const s0 = rows[0][k], s1 = rows[0][k + 1];
    face(bx, material, [pt(s0, 0), pt(s1, 0), pt(s1, 0, -fd), pt(s0, 0, -fd)], out);
    face(bx, material, [pt(s0, 0, -fd), pt(s1, 0, -fd), under(s1), under(s0)], DOWN);
  }
  // the ribs of round tiles, from the eaves up to the ridge, the hip or the gable
  const rw = 0.16, rh = 0.08, top = breaks.at(-1), n = Math.floor(L / step);
  for (let j = 0; j < n; j++) {
    const s = (L - (n - 1) * step) / 2 + j * step, dc = Math.min(s, L - s), end = dc < cap ? dc : top;
    if (end < 0.4) continue;
    const us = [...breaks.filter((u) => u < end - 1e-6), end];
    for (let k = 0; k < us.length - 1; k++) {
      const a0 = pt(s - rw / 2, us[k], rh), a1 = pt(s + rw / 2, us[k], rh), b0 = pt(s - rw / 2, us[k + 1], rh), b1 = pt(s + rw / 2, us[k + 1], rh);
      face(bx, material, [a0, a1, b1, b0], UP);
      face(bx, material, [pt(s - rw / 2, us[k], -0.02), a0, b0, pt(s - rw / 2, us[k + 1], -0.02)], back);
      face(bx, material, [pt(s + rw / 2, us[k], -0.02), a1, b1, pt(s + rw / 2, us[k + 1], -0.02)], way);
      if (k === 0) face(bx, material, [pt(s - rw / 2, 0, -0.02), pt(s + rw / 2, 0, -0.02), a1, a0], out);
    }
  }
}
