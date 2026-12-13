// The old buildings of 1986 inside the outline, seen only from far in 93 and in part in 50: cream walls with
// windows in rows, a slope of green glazed tiles along the top of each wall (86, 50, 93), flat dark roofs (93).
// Their faces are drawn by one rule: a window 1.6 m wide and 1.7 m tall every 3.6 m in each storey of 3.4 m; the
// north range's south face, on the courtyard, has bay windows (50). The low west range has an arcade on the
// courtyard and a dark roof in squares (93). None of their faces is seen well enough to draw it otherwise.
import { NORTH, NW, PENT, SOUTH, WEST, SW, OLD_STOREY, A6, W1, FOOT, Boxes, box, facesOf, fbox, openWall, xz } from "./common.js";

const WALLM = "renderBeige", GREEN = "roofGreen", ROOFM = "roofDark", GLASS = "glass", FRAME = "paint";
const WALL = -0.4;

/** A solid of eight corners [u, d, y] on a face, bottom four then top four, each four going round the same way:
 * six faces, each turned to face out of the solid. */
function solid(x, f, m, pts) {
  const P = pts.map(([u, d, y]) => { const [a, b] = f.ab(u, d), [px, pz] = xz(a, b); return [px, y, pz]; });
  const c = [0, 1, 2].map((i) => P.reduce((s, p) => s + p[i], 0) / 8);
  const faces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  for (const fc of faces) {
    let q = fc.map((i) => P[i]);
    const u = q[1].map((v, i) => v - q[0][i]), w = q[2].map((v, i) => v - q[0][i]);
    const nrm = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const mid = [0, 1, 2].map((i) => (q[0][i] + q[2][i]) / 2 - c[i]);
    if (nrm[0] * mid[0] + nrm[1] * mid[1] + nrm[2] * mid[2] < 0) q = q.reverse();
    x.quad(m, ...q);
  }
}

/** The slope of green tiles along a wall's top from u0 to u1: from the wall's top 0.3 m inside it down to `drop`
 * lower and `out` out of it (86: a deep slope of tiles over the sign wall). */
function slope(x, f, u0, u1, top, drop = 1.1, out = 0.8) {
  solid(x, f, GREEN, [[u0 - out, -0.3, top - drop], [u1 + out, -0.3, top - drop], [u1 + out, out, top - drop], [u0 - out, out, top - drop],
    [u0 - out, -0.3, top + 0.05], [u1 + out, -0.3, top + 0.05], [u1 + out, out, top - drop + 0.12], [u0 - out, out, top - drop + 0.12]]);
}

/** A wall by the rule: storeys of 3.4 m from the ground to the slope, a window every 3.6 m. `skip`: [u0, u1]
 * stretches without windows (where another block stands before the wall). */
function ruled(x, f, u0, u1, top, skip = [], ground = true, base = 0) {
  const holes = [], n = Math.floor((top - 1.0) / OLD_STOREY);
  if (base) {
    // a storey standing on a roof at `base`: one row of windows, the wall from the roof up
    const m = Math.max(1, Math.round((u1 - u0 - 1.2) / 3.6)), step = (u1 - u0) / m;
    for (let i = 0; i < m; i++) {
      const c = u0 + step * (i + 0.5), h = [c - 0.8, c + 0.8, base + 0.95, base + 2.45];
      holes.push(h);
      fbox(x, f, GLASS, h[0] - 0.05, h[1] + 0.05, -0.3, -0.22, h[2] - 0.05, h[3] + 0.05);
    }
    openWall(x, f, WALLM, u0, u1, base, base + top - 0.3, WALL, 0, holes);
    return holes;
  }
  const m = Math.max(1, Math.round((u1 - u0 - 1.2) / 3.6)), step = (u1 - u0) / m;
  for (let k = ground ? 0 : 1; k < n; k++) {
    for (let i = 0; i < m; i++) {
      const c = u0 + step * (i + 0.5);
      if (skip.some(([s0, s1]) => c > s0 && c < s1)) continue;
      const h = [c - 0.8, c + 0.8, k * OLD_STOREY + 0.95, k * OLD_STOREY + 2.65];
      holes.push(h);
      fbox(x, f, GLASS, h[0] - 0.05, h[1] + 0.05, -0.3, -0.22, h[2] - 0.05, h[3] + 0.05);
      fbox(x, f, FRAME, c - 0.03, c + 0.03, -0.22, -0.16, h[2], h[3]);
    }
  }
  openWall(x, f, WALLM, u0, u1, FOOT, top - 0.3, WALL, 0, holes);
  return holes;
}

/** A block's dark roof, inside its walls, under the slope's inner edge. */
function roof(x, B, top, from = FOOT) {
  box(x, WALLM, B.a0 - WALL, B.a1 + WALL, B.b0 - WALL, B.b1 + WALL, from, top - 0.7);
  box(x, ROOFM, B.a0 - WALL + 0.01, B.a1 + WALL - 0.01, B.b0 - WALL + 0.01, B.b1 + WALL - 0.01, top - 0.7, top - 0.45);
}

/** The north range: its south face on the courtyard with bay windows every 9 m from the second storey up (50:
 * bays standing out under slopes of green tiles); its north face on Beijing West Road and its west end by the rule
 * (not seen). */
function north(x) {
  const F = facesOf(NORTH), top = NORTH.top;
  ruled(x, F.south, 0, F.south.len, top);
  ruled(x, F.north, 0, F.north.len, top);
  ruled(x, F.west, 0, F.west.len, top);
  for (const f of [F.south, F.north]) slope(x, f, 0, f.len - 0.85, top);
  slope(x, F.west, 0, F.west.len, top);
  const f = F.south;
  for (let u = 6.0; u + 3.0 < f.len - 3.0; u += 9.0) {
    const y0 = OLD_STOREY + 0.6, y1 = top - 1.6;
    fbox(x, f, WALLM, u, u + 0.3, 0.0, 0.9, y0, y1);
    fbox(x, f, WALLM, u + 2.7, u + 3.0, 0.0, 0.9, y0, y1);
    for (let k = 1; k * OLD_STOREY < y1 - 1; k++) {
      fbox(x, f, WALLM, u, u + 3.0, 0.0, 0.9, k * OLD_STOREY + 0.6, k * OLD_STOREY + 0.95);
      fbox(x, f, GLASS, u + 0.25, u + 2.75, 0.5, 0.6, k * OLD_STOREY + 0.9, k * OLD_STOREY + 2.7);
    }
    fbox(x, f, WALLM, u, u + 3.0, 0.0, 0.9, y1 - 0.6, y1);
    solid(x, f, GREEN, [[u - 0.1, 0.0, y1], [u + 3.1, 0.0, y1], [u + 3.1, 1.1, y1], [u - 0.1, 1.1, y1],
      [u - 0.1, 0.0, y1 + 0.7], [u + 3.1, 0.0, y1 + 0.7], [u + 3.1, 1.1, y1 + 0.1], [u - 0.1, 1.1, y1 + 0.1]]);
  }
  roof(x, NORTH, top);
  // the penthouse at its west end: walls by the rule, its own slope and roof
  const P = facesOf(PENT);
  for (const f of Object.values(P)) { ruled(x, f, 0, f.len, PENT.top - top + 0.95, [], true, top - 0.65); slope(x, f, 0, f.len, PENT.top, 0.8, 0.5); }
  roof(x, PENT, PENT.top, top - 0.65);
}

/** The lower block west of the five-storey range, to the outline's west side: by the rule. */
function northWest(x) {
  const F = facesOf(NW), top = NW.top;
  for (const f of [F.north, F.west, F.south]) ruled(x, f, 0, f.len, top);
  ruled(x, F.east, 0, F.east.len, top);
  slope(x, F.north, 0, F.north.len, top);
  slope(x, F.west, 0, F.west.len, top);
  slope(x, F.south, 0, F.south.len, top);
  roof(x, NW, top);
}

/** The south range west of the new wing: windows by the rule on both long faces, its west end on the low west
 * range. */
function south(x) {
  const F = facesOf(SOUTH), top = SOUTH.top;
  const hid = A6 - SOUTH.a0; // its south face west of A6 stands behind the south-west wing's neck
  ruled(x, F.south, 0, F.south.len, top, [[0, hid]]);
  ruled(x, F.north, 0, F.north.len, top);
  slope(x, F.south, hid + 0.8, F.south.len - 0.85, top);
  slope(x, F.north, 0.85, F.north.len - 0.85, top);
  roof(x, SOUTH, top);
}

/** The low west range: on the courtyard an arcade, piers every 3.6 m before a wall 2.4 m back (93: a row of
 * openings under the green slope); its west face by the rule; its roof dark in squares with pale lines (93). */
function west(x) {
  const F = facesOf(WEST), top = WEST.top, e = F.east;
  ruled(x, F.west, 0, F.west.len, top);
  slope(x, F.west, 0, F.west.len, top);
  // the arcade: piers, a beam over them, the wall behind with windows by the rule
  const L = SOUTH.b0 - WEST.b0; // the south range stands before the rest of this face
  const m = Math.round(L / 3.6), step = L / m;
  for (let i = 0; i <= m; i++) fbox(x, e, WALLM, i * step - 0.25, Math.min(L, i * step + 0.25), -0.5, 0, FOOT, OLD_STOREY - 0.4);
  fbox(x, e, WALLM, -0.1, L, -2.4, 0, OLD_STOREY - 0.4, top - 0.75);
  const back = { len: e.len, ab: (u, d) => e.ab(u, d - 2.4) };
  ruled(x, back, 0.3, L, OLD_STOREY + 1.0, [], true);
  // the upper storey's windows on the face
  const holes = [];
  for (let i = 0; i < m; i++) {
    const c = (i + 0.5) * step, h = [c - 0.8, c + 0.8, OLD_STOREY + 0.95, OLD_STOREY + 2.65];
    if (c + 0.9 > L) continue;
    fbox(x, e, GLASS, h[0] - 0.05, h[1] + 0.05, 0.02, 0.08, h[2], h[3]);
  }
  slope(x, e, 0, L - 0.85, top);
  box(x, WALLM, WEST.a0 - WALL, WEST.a1 - 2.4, WEST.b0 - WALL, WEST.b1, FOOT, top - 0.7);
  box(x, ROOFM, WEST.a0 - WALL + 0.01, WEST.a1 - 0.31, WEST.b0 - WALL + 0.01, WEST.b1, top - 0.7, top - 0.45);
  for (let b = WEST.b0 + 3.0; b < WEST.b1 - 1; b += 3.0) box(x, "roofPale", WEST.a0 - WALL + 0.2, WEST.a1 - 0.5, b - 0.08, b + 0.08, top - 0.45, top - 0.4);
  for (let a = WEST.a0 + 2.2; a < WEST.a1 - 1; a += 2.2) box(x, "roofPale", a - 0.08, a + 0.08, WEST.b0 - WALL + 0.2, WEST.b1 - 0.2, top - 0.45, top - 0.41);
}

/** The south-west wing (A2 to A6), three storeys: its neck from the south range to b 26 and its broad end to the
 * outline's south side, all by the rule (93: its east face over the court has three rows of windows). */
function southWest(x) {
  const top = SW.top;
  const neck = { a0: W1, a1: A6, b0: SOUTH.b1, b1: 26.0 }, end = { a0: -54.35, a1: -24.1, b0: 26.0, b1: 59.5 };
  const Fn = facesOf(neck), Fe = facesOf(end);
  for (const f of [Fn.east, Fn.west, Fe.south, Fe.west]) { ruled(x, f, 0, f.len, top); slope(x, f, 0, f.len, top); }
  // the broad end's east face (A5 to A6 comes on its line within 0.4 m) and its north face west of the neck
  ruled(x, Fe.east, 0, Fe.east.len, top); slope(x, Fe.east, 0, Fe.east.len, top);
  ruled(x, Fe.north, 0, neck.a0 - end.a0, top); slope(x, Fe.north, 0, neck.a0 - end.a0 - 0.85, top);
  roof(x, neck, top);
  roof(x, { a0: end.a0, a1: end.a1, b0: end.b0 + 0.02, b1: end.b1 }, top);
}

export function old(b) {
  const x = new Boxes();
  north(x);
  northWest(x);
  south(x);
  west(x);
  southWest(x);
  x.flush(b);
}
