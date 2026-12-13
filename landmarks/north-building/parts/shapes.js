// The building's own frame and the shapes its parts share. The outline is a rectangle turned 8.2 degrees on the
// map, so every part is drawn in the rectangle's own axes: a east along its south side, b out of its south side,
// from its centre. Walls are set along the lines of the plan (../kit/plan.js: frameOf, wallsOf, Boxes).
import { frameOf } from "../../kit/plan.js";
import { RINGS, SKIN, TOWER, FOOT, BASE, BASEMENT } from "./common.js";

const ring = RINGS["WAY-88778620"].outer;
const south = frameOf(ring[2], ring[3]);
/** The unit vectors along the south side (east) and out of it (south), on the map's x and z. */
export const T = south.t, N = south.n;
/** Half the outline's length and half its depth. */
export const HL = south.l / 2, HD = frameOf(ring[1], ring[2]).l / 2;
const O = [0, 1].map((k) => ring.reduce((s, p) => s + p[k], 0) / ring.length);
/** A point (a, b) of the building's frame on the map's [x, z]. */
export const at2 = (a, b) => [O[0] + a * T[0] + b * N[0], O[1] + a * T[1] + b * N[1]];
/** A point (a, y, b) of the building's frame in the model's [x, y, z]. */
export const at3 = (a, y, b) => [O[0] + a * T[0] + b * N[0], y, O[1] + a * T[1] + b * N[1]];
/** A direction (a, y, b) of the building's frame in the model's. */
export const dir3 = (a, y, b) => [a * T[0] + b * N[0], y, a * T[1] + b * N[1]];
/** The building's frame as a wall's, for Boxes.add: s is a, d is b. */
export const LOCAL = { p: O, t: T, n: N };
export const UP = [0, 1, 0], DOWN = [0, -1, 0];
/** The pale stone of the band, the lintels, the sills, the door's posts and the tower's panels; the base's blocks. */
export const PALE = "renderBeige", BLOCKS = "concrete";
/** The rafters' ends under the eaves: painted red, as the eaves of the north front in Commons 125 show. */
export const RAFTER = "paintRed";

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

/** A beam from A to B, points (a, y, b) of the building's frame: `w` wide across its way on the plan, from h0 to
 * h1 above the line. For ridges, which run level or along a slope. */
export function beam(bx, material, A, B, w, h0, h1) {
  const da = B[0] - A[0], db = B[2] - A[2], l = Math.hypot(da, db);
  const pa = (-db / l) * (w / 2), pb = (da / l) * (w / 2);
  const c = (P, side, h) => at3(P[0] + side * pa, P[1] + h, P[2] + side * pb);
  const a = [c(A, -1, h0), c(A, 1, h0), c(A, 1, h1), c(A, -1, h1)], e = [c(B, -1, h0), c(B, 1, h0), c(B, 1, h1), c(B, -1, h1)];
  const left = dir3(pa, 0, pb), along = dir3(da, B[1] - A[1], db);
  face(bx, material, [a[3], a[2], e[2], e[3]], UP);
  face(bx, material, [a[0], a[1], e[1], e[0]], DOWN);
  face(bx, material, [a[1], a[2], e[2], e[1]], left);
  face(bx, material, [a[0], a[3], e[3], e[0]], left.map((v) => -v));
  face(bx, material, a, along.map((v) => -v));
  face(bx, material, e, along);
}

/** A window in the wall `w` from a to b along it and from y0 to y1: a dark red frame with its glazing bars
 * before the glass (the glass is the building's core), and a pale stone sill and lintel when asked.
 * `door`: red leaves up to that height instead of the lower panes. */
export function opening(bx, w, a, b, y0, y1, { sill = 0, lintel = 0, front = 0, door = 0, panes = [3, 3] } = {}) {
  const F = "paintRed", d0 = -0.36, d1 = -0.2;
  bx.add(F, w.p, w, a - 0.03, a + 0.07, d0, d1, y0 - 0.03, y1 + 0.03);
  bx.add(F, w.p, w, b - 0.07, b + 0.03, d0, d1, y0 - 0.03, y1 + 0.03);
  bx.add(F, w.p, w, a + 0.05, b - 0.05, d0, d1, y1 - 0.07, y1 + 0.03);
  bx.add(F, w.p, w, a + 0.05, b - 0.05, d0, d1, y0 - 0.03, y0 + 0.07);
  if (door) {
    // two leaves with a gap between them, and the bar under the light over them
    const m = (a + b) / 2;
    bx.add(F, w.p, w, a + 0.05, m - 0.012, -0.35, -0.26, y0 + 0.05, y0 + door);
    bx.add(F, w.p, w, m + 0.012, b - 0.05, -0.35, -0.26, y0 + 0.05, y0 + door);
    bx.add(F, w.p, w, a + 0.05, b - 0.05, d0 + 0.02, d1 - 0.02, y0 + door - 0.02, y0 + door + 0.07);
  } else {
    // the glazing bars: panes[0] panes across, panes[1] up
    for (let k = 1; k < panes[0]; k++) { const m = a + ((b - a) * k) / panes[0]; bx.add(F, w.p, w, m - 0.025, m + 0.025, d0 + 0.02, d1 - 0.02, y0 + 0.05, y1 - 0.05); }
    for (let k = 1; k < panes[1]; k++) { const t = y0 + ((y1 - y0) * k) / panes[1]; bx.add(F, w.p, w, a + 0.05, b - 0.05, d0 + 0.02, d1 - 0.02, t - 0.025, t + 0.025); }
  }
  if (lintel) bx.add(PALE, w.p, w, a - 0.18, b + 0.18, -0.4, front + 0.04, y1, y1 + lintel);
  if (sill) bx.add(PALE, w.p, w, a - 0.12, b + 0.12, -0.4, front + 0.09, y0 - sill, y0);
}

/** A stretch of wall from s0 to s1 along `w` and from yb to yt, with openings: `cols` is a list of
 * { s: the middle along the wall, w: the width, wins: [[y0, y1, options], ...] from the lowest up }. The wall
 * is a skin: solid piers between the columns, and in a column the wall below, between and above its windows. */
export function wallFace(bx, w, s0, s1, yb, yt, cols, { material = "brickGrey", back = -SKIN, front = 0, sill = 0.16, lintel = 0.28 } = {}) {
  let at = s0;
  for (const c of [...cols].sort((p, q) => p.s - q.s)) {
    const a = c.s - c.w / 2, b = c.s + c.w / 2;
    bx.add(material, w.p, w, at, a, back, front, yb, yt);
    let y = yb;
    for (const [y0, y1, o = {}] of c.wins) {
      const sl = o.sill ?? sill, ln = o.lintel ?? lintel;
      // the wall stops 2 cm inside the sill and begins 2 cm inside the lintel: no face of one lies on the other's
      bx.add(material, w.p, w, a, b, back, front, y, y0 - sl + (sl ? 0.02 : 0));
      opening(bx, w, a, b, y0, y1, { ...o, sill: sl, lintel: ln, front });
      y = y1 + ln - (ln ? 0.02 : 0);
    }
    bx.add(material, w.p, w, a, b, back, front, y, yt);
    at = b;
  }
  bx.add(material, w.p, w, at, s1, back, front, yb, yt);
}

/**
 * One side of a tiled roof whose eaves run round a rectangle: the slope that rises inward from one side of the
 * eaves, cut by the hips at its two ends, with the round tiles' ribs running down it, the tiles' ends along the
 * eaves, the underside of the eaves back to the wall and the red rafters' ends under it.
 *   e0: the eaves' corner where the side begins (a, b); e: the unit vector along the eaves; i: the one inward;
 *   L: the side's length; y: the eaves' edge; breaks: the distances inward at which the slope changes, from 0;
 *   cap: past this distance inward the side is no longer cut by the hips (a gable stands there); h(u): the
 *   height above the eaves' edge at u inward; lift(s, u): what the turned-up corners add; wall: how far in from
 *   the eaves' edge the wall stands.
 */
export function roofSide(bx, { e0, e, i, L, y, breaks, cap, h, lift, wall, material = "roofDark", step = 0.45 }) {
  const pt = (s, u, dy = 0) => at3(e0[0] + s * e[0] + u * i[0], y + h(u) + lift(s, u) + dy, e0[1] + s * e[1] + u * i[1]);
  const out = dir3(-i[0], 0, -i[1]), along = dir3(e[0], 0, e[1]), back = along.map((v) => -v);
  // stations along a row: close together near the two ends, where the corners turn up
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
  const fd = 0.16, under = (s) => at3(e0[0] + Math.max(wall, Math.min(L - wall, s)) * e[0] + (wall + 0.1) * i[0], y - 0.34, e0[1] + Math.max(wall, Math.min(L - wall, s)) * e[1] + (wall + 0.1) * i[1]);
  for (let k = 0; k < rows[0].length - 1; k++) {
    const s0 = rows[0][k], s1 = rows[0][k + 1];
    face(bx, material, [pt(s0, 0), pt(s1, 0), pt(s1, 0, -fd), pt(s0, 0, -fd)], out);
    face(bx, material, [pt(s0, 0, -fd), pt(s1, 0, -fd), under(s1), under(s0)], DOWN);
  }
  // the red rafters' ends under the eaves, one every 0.36 m (Commons 125); they fan at the corners
  const loc = (s, u, yy) => [e0[0] + s * e[0] + u * i[0], yy, e0[1] + s * e[1] + u * i[1]];
  for (let s = 0.5; s < L - 0.4; s += 0.36) {
    const c = Math.max(wall, Math.min(L - wall, s));
    beam(bx, RAFTER, loc(s, 0.07, y + h(0) + lift(s, 0) - fd - 0.04), loc(c, wall + 0.02, y - 0.38), 0.11, -0.11, 0);
  }
  // the ribs of round tiles, from the eaves up to the ridge, the hip or the gable
  const rw = 0.17, rh = 0.09, top = breaks.at(-1), n = Math.floor(L / step);
  for (let j = 0; j < n; j++) {
    const s = (L - (n - 1) * step) / 2 + j * step, dc = Math.min(s, L - s), end = dc < cap ? dc : top;
    if (end < 0.4) continue;
    const us = [...breaks.filter((u) => u < end - 1e-6), end];
    for (let k = 0; k < us.length - 1; k++) {
      const a0 = pt(s - rw / 2, us[k], rh), a1 = pt(s + rw / 2, us[k], rh), b0 = pt(s - rw / 2, us[k + 1], rh), b1 = pt(s + rw / 2, us[k + 1], rh);
      face(bx, material, [a0, a1, b1, b0], UP);
      face(bx, material, [pt(s - rw / 2, us[k], -0.02), a0, b0, pt(s - rw / 2, us[k + 1], -0.02)], back);
      face(bx, material, [pt(s + rw / 2, us[k], -0.02), a1, b1, pt(s + rw / 2, us[k + 1], -0.02)], along);
      if (k === 0) face(bx, material, [pt(s - rw / 2, 0, -0.02), pt(s + rw / 2, 0, -0.02), a1, a0], out);
    }
  }
}

/** The body's south wall, in the building's frame: the tower stands `proj` out of it. */
export const BS = HD - TOWER.proj;
/** Half the tower's width, and its north face. */
export const TW = TOWER.width / 2, TN = HD - TOWER.depth;
/** The body's and the tower's plans on the map, anticlockwise from the north-east corner. */
export const BODY_PLAN = [at2(HL, -HD), at2(-HL, -HD), at2(-HL, BS), at2(HL, BS)];
export const TOWER_PLAN = [at2(TW, TN), at2(-TW, TN), at2(-TW, HD), at2(TW, HD)];

/** A wall from the ground up: the base of stone blocks with the basement's windows, the pale stone band under
 * the main floor, and the brick above with its windows. `cols`: as wallFace's, and `low: true` on a column
 * gives it a basement window. */
export function wall(bx, w, s0, s1, top, cols) {
  const low = cols.filter((c) => c.low).map((c) => ({ s: c.s, w: 1.3, wins: [[BASEMENT.y0, BASEMENT.y1, { sill: 0, lintel: 0, panes: [3, 2] }]] }));
  wallFace(bx, w, s0 - 0.1, s1 + 0.1, FOOT, BASE - 0.15, low, { material: BLOCKS, front: 0.1 });
  bx.add(PALE, w.p, w, s0 - 0.14, s1 + 0.14, -SKIN + 0.05, 0.14, BASE - 0.18, BASE + 0.32);
  bx.add(PALE, w.p, w, s0 - 0.2, s1 + 0.2, -SKIN + 0.08, 0.2, BASE + 0.1, BASE + 0.27);
  wallFace(bx, w, s0, s1, BASE + 0.3, top, cols.filter((c) => c.wins.length));
}
