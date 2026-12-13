// The shapes the parts are made of (not a part: the parts call these). Every wall is drawn along a wall of the
// outline, { p, q, t, n, l } from ../../kit/plan.js (wallsOf): s metres along it from p, d metres out of its
// line (negative: inside the outline). Tops may slope: a top is { at(x, z), cuts: [g(x, z)] }, where `at` is
// linear between the lines g = 0 (each g linear), so that a roof is flat on each piece between them.
import * as THREE from "three";
import { hash } from "../../kit/gothic.js";
import { FOOT, REVEAL } from "./common.js";

/** The point of wall w at s along it and d out of it: [x, z]. */
export const on = (w, s, d = 0) => [w.p[0] + s * w.t[0] + d * w.n[0], w.p[1] + s * w.t[1] + d * w.n[1]];

/** A flat top at height h. */
export const flat = (h) => ({ at: () => h, cuts: [] });

/** The places along wall w where its top bends: 0, the s where a cut line crosses it, and l. */
export function bends(w, top) {
  const out = [0, w.l];
  for (const g of top.cuts) {
    const a = g(...w.p), b = g(...w.q);
    if (a * b < 0) out.push((a / (a - b)) * w.l);
  }
  return out.sort((x, y) => x - y);
}

/** The top of wall w at s along it (d out of it). */
export const topAt = (w, top, s, d = 0) => top.at(...on(w, s, d));

/**
 * An upright face on wall w, d out of its line, from s0 to s1 along it, between a foot y0 and a top: a number
 * or a top ({ at, cuts }) followed along the wall. Faces out of the wall; `inward` turns it round.
 */
export function upright(boxes, m, w, s0, s1, d, y0, top, inward = false) {
  const T = typeof top === "number" ? flat(top) : top, F = typeof y0 === "number" ? flat(y0) : y0;
  const ss = [s0, ...[...bends(w, T), ...bends(w, F)].filter((s) => s > s0 && s < s1).sort((x, y) => x - y), s1];
  for (let k = 0; k < ss.length - 1; k++) {
    const a = on(w, ss[k], d), b = on(w, ss[k + 1], d);
    const fa = F.at(...on(w, ss[k], 0)), fb = F.at(...on(w, ss[k + 1], 0));
    const ta = Math.max(fa, T.at(...on(w, ss[k], 0))), tb = Math.max(fb, T.at(...on(w, ss[k + 1], 0)));
    const P = [[a[0], fa, a[1]], [b[0], fb, b[1]], [b[0], tb, b[1]], [a[0], ta, a[1]]];
    if (inward) boxes.quad(m, P[1], P[0], P[3], P[2]);
    else boxes.quad(m, ...P);
  }
}

/** A strip along wall w from s0 to s1 and d0 to d1 out of it, at the height of `top` along the wall, facing up
 * (or down). */
export function strip(boxes, m, w, s0, s1, d0, d1, top, up = true) {
  const ss = [s0, ...bends(w, top).filter((s) => s > s0 && s < s1), s1];
  for (let k = 0; k < ss.length - 1; k++) {
    const ya = top.at(...on(w, ss[k], 0)), yb = top.at(...on(w, ss[k + 1], 0));
    const P = [[...on(w, ss[k], d0)], [...on(w, ss[k + 1], d0)], [...on(w, ss[k + 1], d1)], [...on(w, ss[k], d1)]];
    const V = P.map(([x, z], i) => [x, i === 0 || i === 3 ? ya : yb, z]);
    if (up) boxes.quad(m, V[0], V[3], V[2], V[1]);
    else boxes.quad(m, ...V);
  }
}

/** A flat face across wall w at height y, from s0 to s1 along it and d0 to d1 out of it, facing down (or up). */
export function across(boxes, m, w, s0, s1, d0, d1, y, up = false) {
  const P = [on(w, s0, d0), on(w, s1, d0), on(w, s1, d1), on(w, s0, d1)].map(([x, z]) => [x, y, z]);
  if (up) boxes.quad(m, P[0], P[3], P[2], P[1]);
  else boxes.quad(m, ...P);
}

/** A face square to wall w at s, from d0 to d1 out of it and y0 to y1, facing along the wall (+t), or back. */
export function end(boxes, m, w, s, d0, d1, y0, y1, back = false) {
  const a = on(w, s, d0), b = on(w, s, d1);
  const P = [[b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]]];
  if (back) boxes.quad(m, P[1], P[0], P[3], P[2]);
  else boxes.quad(m, ...P);
}

/** The part of a ring where g >= 0 (Sutherland-Hodgman; g linear). */
function clip(ring, g) {
  const out = [];
  for (let k = 0; k < ring.length; k++) {
    const p = ring[k], q = ring[(k + 1) % ring.length], a = g(...p), b = g(...q);
    if (a >= 0) out.push(p);
    if (a * b < 0) {
      const t = a / (a - b);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}

/** The roof over a ring at its top (raised by dy): flat triangles on each piece between the top's cut lines. */
export function roof(boxes, m, ring, top, dy = 0) {
  let pieces = [ring];
  for (const g of top.cuts) pieces = pieces.flatMap((r) => [clip(r, g), clip(r, (x, z) => -g(x, z))]).filter((r) => r.length >= 3);
  for (const piece of pieces) {
    const tris = THREE.ShapeUtils.triangulateShape(piece.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const [i, j, k] of tris) {
      const P = [i, j, k].map((n) => [piece[n][0], top.at(...piece[n]) + dy, piece[n][1]]);
      const ab = [P[1][0] - P[0][0], P[1][2] - P[0][2]], ac = [P[2][0] - P[0][0], P[2][2] - P[0][2]];
      if (ab[1] * ac[0] - ab[0] * ac[1] > 0) boxes.tri(m, P[0], P[1], P[2]);
      else boxes.tri(m, P[0], P[2], P[1]);
    }
  }
}

/**
 * A wall of `m` on wall w from s0 to s1, at its line, from `y0` up to `top`, with openings `holes`
 * ([{ s0, s1, y0, y1 }], all under the top): each set back REVEAL behind the face, its four reveals in `m`, and
 * in it glass (`pane`) with a mullion and a transom.
 */
export function holed(boxes, m, w, s0, s1, y0, top, holes = [], pane = "glass") {
  const yH = holes.length ? Math.max(...holes.map((o) => o.y1)) : y0;
  const ys = [...new Set([y0, yH, ...holes.flatMap((o) => [o.y0, o.y1])])].sort((a, b) => a - b);
  for (let k = 0; k < ys.length - 1; k++) {
    const a = ys[k], b = ys[k + 1], mid = (a + b) / 2;
    const gaps = holes.filter((o) => o.y0 < mid && o.y1 > mid).map((o) => [o.s0, o.s1]).sort((x, y) => x[0] - y[0]);
    let s = s0;
    for (const [g0, g1] of [...gaps, [s1, s1]]) {
      if (g0 > s + 1e-4) upright(boxes, m, w, s, g0, 0, a, b);
      s = Math.max(s, g1);
    }
  }
  upright(boxes, m, w, s0, s1, 0, yH, top);
  for (const o of holes) {
    end(boxes, m, w, o.s0, -REVEAL, 0, o.y0, o.y1);
    end(boxes, m, w, o.s1, -REVEAL, 0, o.y0, o.y1, true);
    across(boxes, m, w, o.s0, o.s1, -REVEAL, 0, o.y1);
    across(boxes, m, w, o.s0, o.s1, -REVEAL, 0, o.y0, true);
    upright(boxes, pane, w, o.s0, o.s1, -REVEAL, o.y0, o.y1);
    const c = (o.s0 + o.s1) / 2, t = o.y0 + (o.y1 - o.y0) * 0.7;
    boxes.add("screenGrey", w.p, w, c - 0.03, c + 0.03, -REVEAL - 0.02, -REVEAL + 0.06, o.y0, o.y1);
    boxes.add("screenGrey", w.p, w, o.s0, o.s1, -REVEAL - 0.02, -REVEAL + 0.05, t, t + 0.06);
  }
}

/**
 * The narrow upright windows of the dark grey walls (panorama 45: the cube's north-east face; panorama 63): slits
 * about 0.5 m wide and 2.6 m tall, scattered. By rule: places every 4.5 m along and every 4.0 m up, one in three
 * glazed when the hash says so, each moved a little along.
 */
export function slits(w, seed, from, to, ymax, y0 = 1.4) {
  const out = [], pitch = 4.5, n = Math.floor((to - from - 1.5) / pitch);
  for (let i = 0; i <= n; i++) for (let y = y0; y + 2.6 <= ymax - 1.0; y += 4.0) {
    if (hash(seed, i, y) > 0.36) continue;
    const c = from + 0.75 + i * pitch + (hash(seed, i, y, 3) - 0.5) * 2.0;
    if (c - 0.25 < from + 0.6 || c + 0.25 > to - 0.6) continue;
    out.push({ s0: c - 0.25, s1: c + 0.25, y0: y, y1: y + 2.6 });
  }
  return out;
}

/**
 * A glass curtain wall on wall w from s0 to s1, from y0 up to `top`: the glass (`glass`, with a pane in four of
 * `pale` by the hash) `d` out of the line, and silver mullions every `col` metres and transoms every `row`, the
 * transoms at each floor in `floors` deeper. Everything stops under the top where it slopes.
 */
export function curtain(boxes, w, seed, s0, s1, y0, top, { d = -0.25, col = 1.4, row = 1.8, floors = [], glass = "glassPale", pale = "glassGreen", share = 0.1 } = {}) {
  const T = typeof top === "number" ? flat(top) : top;
  upright(boxes, glass, w, s0, s1, d, y0, T);
  const nc = Math.max(1, Math.round((s1 - s0) / col)), cw = (s1 - s0) / nc;
  const h = (s) => topAt(w, T, s);
  for (let i = 0; i < nc; i++) {
    const a = s0 + i * cw, hs = Math.min(h(a), h(a + cw)) - 0.05;
    for (let y = y0, j = 0; y + row <= hs + 1e-6; y += row, j++) {
      if (hash(seed, i, j) < share) boxes.add(pale, w.p, w, a + 0.04, a + cw - 0.04, d + 0.015, d + 0.03, y + 0.04, y + row - 0.04);
    }
  }
  for (let i = 0; i <= nc; i++) {
    const s = s0 + i * cw, hs = h(Math.min(s1, Math.max(s0, s))) - 0.02;
    if (hs > y0) boxes.add("screenSilver", w.p, w, s - 0.05, s + 0.05, d - 0.05, d + 0.12, y0, hs);
  }
  const ymax = Math.max(...bends(w, T).map((s) => h(s)));
  for (let y = y0 + row, j = 1; y < ymax; y += row, j++) {
    // the stretch of the wall whose top is above this transom
    const ss = [], N = Math.ceil((s1 - s0) / 0.25);
    for (let k = 0; k <= N; k++) { const s = s0 + ((s1 - s0) * k) / N; if (h(s) > y + 0.12) ss.push(s); }
    if (ss.length < 2) continue;
    const deep = floors.some((f) => Math.abs(f - y) < 0.3);
    boxes.add("screenSilver", w.p, w, ss[0], ss.at(-1), d - 0.04, d + (deep ? 0.16 : 0.1), y - (deep ? 0.09 : 0.04), y + (deep ? 0.09 : 0.04));
  }
}

export { FOOT };
