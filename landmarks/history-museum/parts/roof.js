// The roofs: dark grey clay tiles in rows of round tiles (063, 066, 065, 067; web: grey round tiles).
// The wings (web: 单檐歇山): one eave round three sides, the ridge along the wing, the outer end 歇山: a hip
// from the eave up to about a third of the roof's height, then an upright red gable to the ridge (066 shows
// the red gable of a 歇山 end). Their inner ends run into the middle block's walls.
// The middle block (web: 重檐歇山; 063): a lower eave round the foot of its top floor, on its north and south
// sides and round their corners to the wings' roofs, and over the top floor a 歇山 roof whose ridge runs east
// and west (063 shows its gable at the end of the ridge). The south slopes are drawn after the north ones:
// none is seen.
import { Boxes } from "../../kit/plan.js";
import {
  C0, C1, DEPTH, EAVE, EAVE3, GABLE_LEVEL, LENGTH, OVER, PROFILE, RIB, RIDGE_BAND, MID_RIDGE, S, SKIRT_TOP, T, W0,
  W1, WALL3_TOP, WALL_TOP, WING_RIDGE, at, sbox,
} from "./common.js";
import { face, up } from "./shapes.js";

const TILE = "roofDark", RED = "frameRed";
const QG = PROFILE[GABLE_LEVEL][0];

/** The three roofs with their ridges along s. start, end: "gable" for a 歇山 end, or the s where the roof runs
 * into a wall. foot: the walls' top under the eave. */
export const ROOFS = {
  west: { s0: 0, s1: C0, d0: W0, d1: W1, eave: EAVE, ridge: WING_RIDGE, foot: WALL_TOP, start: "gable", end: C0 + 0.25 },
  east: { s0: C1, s1: LENGTH, d0: W0, d1: W1, eave: EAVE, ridge: WING_RIDGE, foot: WALL_TOP, start: C1 - 0.25, end: "gable" },
  middle: { s0: C0, s1: C1, d0: 0, d1: DEPTH, eave: EAVE3, ridge: MID_RIDGE, foot: WALL3_TOP, start: "gable", end: "gable" },
};

/** A roof's levels after PROFILE: { y, f, b, e0, e1 }. f, b: d of the north and south slopes; e0, e1: s of its
 * two ends (a 歇山 end draws in along the hip, then stands upright). */
export function levels(R) {
  const run = (R.d1 - R.d0) / 2 + OVER, rise = R.ridge - RIDGE_BAND - R.eave;
  return PROFILE.map(([q, r]) => ({
    y: R.eave + r * rise, f: R.d0 - OVER + q * run, b: R.d1 + OVER - q * run,
    e0: R.start === "gable" ? R.s0 - OVER + Math.min(q, QG) * run : R.start,
    e1: R.end === "gable" ? R.s1 + OVER - Math.min(q, QG) * run : R.end,
  }));
}

/** One slope (after 西大楼's): `rows` gives its two ends [s, d, y] at each level, eave first, the end with the
 * smaller s (or d) first. `axis`: 0 when the eave runs along s (a north or south slope), 1 when it runs along d
 * (an end slope). Draws the tiles' face and the rows of round tiles. */
export function slope(bx, rows, axis) {
  const o = 1 - axis, w = 0.07, h = 0.06;
  const pt = (u, v, y) => (axis === 0 ? at(u, v, y) : at(v, u, y));
  const side = axis === 0 ? [T[0], 0, T[1]] : [S[0], 0, S[1]];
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

function hipRoof(bx, R) {
  const L = levels(R), mid = (R.d0 + R.d1) / 2;
  const sA = R.start === "gable" ? R.s0 - OVER : R.start, sB = R.end === "gable" ? R.s1 + OVER : R.end;
  // the eaves: a flat slab from the walls' top out to the eaves' edge
  sbox(bx, TILE, sA, sB, R.d0 - OVER, R.d1 + OVER, R.foot - 0.04, R.eave);
  for (const d of ["f", "b"]) slope(bx, L.map((l) => [[l.e0, l[d], l.y], [l.e1, l[d], l.y]]), 0);
  const hip = L.slice(0, GABLE_LEVEL + 1), top = L.slice(GABLE_LEVEL);
  const outline = [...top.map((l) => [l.f, l.y]), ...[...top].reverse().slice(1).map((l) => [l.b, l.y])];
  const yg = top[0].y - 0.02;
  for (const [end, dir] of [["e0", -1], ["e1", 1]]) {
    if ((end === "e0" ? R.start : R.end) !== "gable") continue;
    slope(bx, hip.map((l) => [[l[end], l.f, l.y], [l[end], l.b, l.y]]), 1);
    // the 歇山 gable: red, upright, a little inside the slopes' ends (066)
    const s = top[0][end] - dir * 0.12, c = at(s, mid, yg), toward = [dir * T[0], 0, dir * T[1]];
    for (let j = 0; j + 1 < outline.length; j++) {
      const [da, ya] = outline[j], [db, yb] = outline[j + 1];
      face(bx, RED, [c, at(s, da, j === 0 ? yg : ya - 0.05), at(s, db, j + 2 === outline.length ? yg : yb - 0.05)], toward);
    }
  }
}

/** The middle block's lower eave: [s, d] of its corners on the walls, where it turns. Each run: the eave's
 * line out from the wall, and the wall's line, eave first. */
const IN = 0.05, HALF = 0.45;
const lerp = (p, q, k) => p.map((v, i) => v + k * (q[i] - v));
/** Two rows (eave, wall) become three: a level part of the way up, a little hollow. */
const three = ([lo, hi]) => [lo, lo.map((p, i) => { const m = lerp(p, hi[i], HALF); m[2] = lo[0][2] + 0.3 * (hi[0][2] - lo[0][2]); return m; }), hi];
export const SKIRTS = (() => {
  const E = EAVE, Y = SKIRT_TOP, out = [];
  for (const [dw, de, dj] of [[0, -OVER, W0 + 0.3], [DEPTH, DEPTH + OVER, W1 - 0.3]]) {
    const sgn = dw === 0 ? 1 : -1, di = dw + sgn * IN;
    // the long run along the middle block's side
    out.push({ axis: 0, rows: three([[[C0 - OVER, de, E], [C1 + OVER, de, E]], [[C0 + IN, di, Y], [C1 - IN, di, Y]]]) });
    // the two short runs round the corners, to the wings' roofs
    for (const [sw, se] of [[C0, C0 - OVER], [C1, C1 + OVER]]) {
      const si = sw + (sw === C0 ? IN : -IN);
      const [a, b] = sgn > 0 ? [[se, de], [se, dj]] : [[se, dj], [se, de]];
      const [ai, bi] = sgn > 0 ? [[si, di], [si, dj]] : [[si, dj], [si, di]];
      out.push({ axis: 1, rows: three([[[...a, E], [...b, E]], [[...ai, Y], [...bi, Y]]]), end: { s: [se, si], d: dj, toward: sgn } });
    }
  }
  return out;
})();

export function roof(b) {
  const bx = new Boxes();
  for (const R of Object.values(ROOFS)) hipRoof(bx, R);
  // the lower eave's slabs, then its slopes, and a closing face where each short run meets a wing's roof
  sbox(bx, TILE, C0 - OVER, C1 + OVER, -OVER, 0.3, WALL_TOP - 0.04, EAVE);
  sbox(bx, TILE, C0 - OVER, C1 + OVER, DEPTH - 0.3, DEPTH + OVER, WALL_TOP - 0.04, EAVE);
  for (const [s0, s1] of [[C0 - OVER, C0 + 0.3], [C1 - 0.3, C1 + OVER]]) {
    sbox(bx, TILE, s0, s1, -OVER, W0 + 0.3, WALL_TOP - 0.04, EAVE);
    sbox(bx, TILE, s0, s1, W1 - 0.3, DEPTH + OVER, WALL_TOP - 0.04, EAVE);
  }
  for (const k of SKIRTS) {
    slope(bx, k.rows, k.axis);
    if (k.end) {
      const { s: [se, si], d, toward } = k.end;
      face(bx, TILE, [at(se, d, EAVE), at(si, d, SKIRT_TOP), at(si, d, WALL_TOP - 0.04)], [toward * S[0], 0, toward * S[1]]);
    }
  }
  bx.flush(b);
}
