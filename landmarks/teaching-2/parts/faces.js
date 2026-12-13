// The two walls the building is made of, drawn along any wall of the outline (not a part: the parts call these).
//   brickFace: the warm mid-grey brick box of the three upper storeys, with recesses of three widths cut in it, each
//     lined in red tile with a window or two at its top.
//   stoneFace: a pale stone storey with narrow upright windows.
// Each face brings the dark sheet its windows are set in (the frames' colour), so it needs nothing behind it.
// Depths are metres out of the wall's line (negative: inside the outline). Skin, sheet and the cores behind
// them keep to depths of their own, so that no two of them ever have faces in one plane.
import { hash } from "../../kit/gothic.js";
import { BOX, cut, FLOOR, LEVELS, STOREY, TOP } from "./common.js";

/** The bays of the brick box: 4.0 m, a recess 3.3 m wide and a brick pier 0.7 m (panorama 2: a bay is 5.1 degrees
 * at 45 m). A recess is 2.9 m tall from the floor; the red apron under its windows is 1.05 m. */
export const BAY = 4.0, REC_W = 3.3, REC_H = 2.9, APRON = 1.05;
const RED = "frameRed";

/** What a bay holds, by rule: m, a window with a side light; w, two windows; n, one narrow recess; p, two narrow
 * recesses; x, brick. The references show all of them, mixed; which bay has which is not read from them. */
function kindOf(h) { return h < 0.5 ? "m" : h < 0.67 ? "w" : h < 0.8 ? "n" : h < 0.92 ? "p" : "x"; }
const LAYOUT = {
  m: [[0, REC_W, [[0, 0.7, 1], [0.7, 1.25, 0], [1.25, REC_W, 1]]]],
  w: [[0, REC_W, [[0, 1.45, 1], [1.45, 1.85, 0], [1.85, REC_W, 1]]]],
  n: [[0, 1.6, [[0, 1.6, 1]]]],
  p: [[0, 1.3, [[0, 1.3, 1]]], [2.0, REC_W, [[0, 1.3, 1]]]],
  x: [],
};

/** The recesses of bay i (its west end at a) in storey k: [[s0, s1, lights]] along the wall. */
function recessesOf(seed, i, k, a) {
  const own = hash(seed, i, k, 3) < 0.25; // a storey that differs from its bay
  const kind = kindOf(own ? hash(seed, i, k, 4) : hash(seed, i, 1));
  const flip = (own ? hash(seed, i, k, 6) : hash(seed, i, 5)) < 0.5;
  return LAYOUT[kind].map(([r0, r1, lights]) => {
    const f = (u) => (flip ? REC_W - u : u), [s0, s1] = flip ? [f(r1), f(r0)] : [r0, r1];
    return [a + s0, a + s1, lights.map(([u0, u1, g]) => (flip ? [r1 - r0 - u1, r1 - r0 - u0, g] : [u0, u1, g]))];
  });
}

/** What is in a recess s0 to s1 from y0 to y1: the red apron, and above it windows and red strips. */
function recess(boxes, w, s0, s1, lights, y0, y1) {
  const sill = y0 + APRON;
  boxes.add(RED, w.p, w, s0 - 0.03, s1 + 0.03, -0.56, -0.46, y0 - 0.03, sill);
  for (const [u0, u1, glazed] of lights) {
    if (!glazed) { boxes.add(RED, w.p, w, s0 + u0, s0 + u1, -0.56, -0.46, sill - 0.05, y1 + 0.03); continue; }
    // lights about a metre wide; the white sheet behind shows between and round them as their frames
    const n = Math.max(1, Math.round((u1 - u0) / 1.0)), lw = (u1 - u0 - 0.06) / n;
    for (let j = 0; j < n; j++) boxes.add("glass", w.p, w, s0 + u0 + 0.06 + j * lw, s0 + u0 + (j + 1) * lw, -0.56, -0.5, sill + 0.06, y1 - 0.06);
  }
}

/**
 * The brick box's face on wall w: brick from its foot to the parapet, three rows of recesses in bays.
 * `blank`: stretches [s0, s1] with no recess. `open`: holes in the face [{ s0, s1, y0, y1 }] (the tall recess,
 * the slot): no skin and no sheet there.
 */
export function brickFace(boxes, w, seed, { blank = [], open = [] } = {}) {
  const n = Math.floor((w.l - 3.6 + BAY - REC_W) / BAY), first = w.l / 2 - (n * BAY - (BAY - REC_W)) / 2;
  const rows = [{ y0: BOX, y1: FLOOR, k: -1 }];
  for (let k = 0; k < LEVELS; k++) {
    const f = FLOOR + k * STOREY;
    rows.push({ y0: f, y1: f + REC_H, k }, { y0: f + REC_H, y1: k < LEVELS - 1 ? f + STOREY : TOP, k: -1 });
  }
  for (const row of rows) {
    const mid = (row.y0 + row.y1) / 2;
    const holes = open.filter((o) => mid > o.y0 && mid < o.y1).map((o) => [o.s0, o.s1]);
    const gaps = [...holes];
    if (row.k >= 0) for (let i = 0; i < n; i++) for (const [s0, s1, lights] of recessesOf(seed, i, row.k, first + i * BAY)) {
      if (blank.some(([a, b]) => s1 > a && s0 < b)) continue;
      if (holes.some(([a, b]) => s1 > a - 0.5 && s0 < b + 0.5)) continue;
      recess(boxes, w, s0, s1, lights, row.y0, row.y1);
      gaps.push([s0, s1]);
    }
    for (const [s0, s1] of cut(0, w.l, gaps)) boxes.add("brickTaupe", w.p, w, s0, s1, -0.5, 0, row.y0, row.y1);
    for (const [s0, s1] of cut(0.6, w.l - 0.6, holes.map(([a, b]) => [a - 0.35, b + 0.35]))) boxes.add("paint", w.p, w, s0, s1, -1.1, -0.53, row.y0 + (row.k < 0 && row.y0 === BOX ? 0.05 : 0), Math.min(row.y1, TOP - 0.75));
  }
}

/**
 * A pale stone storey on wall w from y0 to y1, its face 0.35 m behind the wall's line (the brick box stands
 * out over it), or `at` metres further in. `win`: [foot, head] of its narrow windows, or null for a plain wall.
 * `frost`: the height of the pale lower light of each window (0: none). `open`: stretches [s0, s1] left open.
 * At the outline's corners the face stops 0.35 m short, where the next wall's face is; `inner` (a wall of the
 * court, whose corners turn the other way) runs it on instead.
 */
export function stoneFace(boxes, w, y0, y1, { from = 0, to = w.l, open = [], win = null, frost = 0, pitch = 2.0, width = 0.95, at = 0, inner = false } = {}) {
  const lo = inner ? -0.4 : 0.35, hi = inner ? w.l + 0.4 : w.l - 0.35;
  if (from <= 0) from = lo;
  if (to >= w.l) to = hi;
  const add = (m, s0, s1, d0, d1, ya, yb) => boxes.add(m, w.p, w, s0, s1, d0 + at, d1 + at, ya, yb);
  for (const [a, b] of cut(from, to, open)) {
    if (b - a < 0.3) continue;
    add("screenGrey", a + 0.43, b - 0.43, -1.4, -1.0, y0 + 0.02, y1 - 0.02); // its ends clear of whatever closes the stretch
    const n = win ? Math.floor((b - a - 1.2) / pitch) : 0;
    if (n < 1) { add("stoneWarm", a, b, -0.95, -0.35, y0, y1); continue; }
    add("stoneWarm", a, b, -0.95, -0.35, y0, win[0]);
    add("stoneWarm", a, b, -0.95, -0.35, win[1], y1);
    const first = (a + b) / 2 - ((n - 1) * pitch) / 2;
    let last = a;
    for (let k = 0; k < n; k++) {
      const c = first + k * pitch, g0 = c - width / 2, g1 = c + width / 2;
      add("stoneWarm", last, g0, -0.95, -0.35, win[0], win[1]);
      last = g1;
      const split = frost ? win[0] + 0.06 + frost : win[0];
      if (frost) add("glassPale", g0 + 0.06, g1 - 0.06, -1.03, -0.97, win[0] + 0.06, split);
      add("glass", g0 + 0.06, g1 - 0.06, -1.03, -0.97, split + 0.06, win[1] - 0.06);
    }
    add("stoneWarm", last, b, -0.95, -0.35, win[0], win[1]);
  }
}

/** A way through a wing on wall w, `depth` metres deep from `front`: its two side walls and its ceiling at y1. */
export function way(boxes, w, depth, [s0, s1], y0, y1, material, front = -0.36) {
  boxes.add(material, w.p, w, s0 - 0.3, s0, -depth, front, y0, y1 + 0.3);
  boxes.add(material, w.p, w, s1, s1 + 0.3, -depth, front, y0, y1 + 0.3);
  boxes.add(material, w.p, w, s0, s1, -depth, front, y1, y1 + 0.3);
}
