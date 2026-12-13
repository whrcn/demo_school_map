// The two walls the building is made of, drawn along any wall of the outline (not a part: the parts call these).
//   brickFace: the warm mid-grey brick box of the three upper storeys, with recesses cut in it in bays, each
//     lined in red tile under its windows.
//   paleFace: a storey of pale tile with narrow upright windows.
// Each face brings the sheet its windows are set in (the frames' colour), so it needs nothing behind it. Depths
// are metres out of the wall's line (negative: inside the outline); skin, lining, glass and sheet keep depths of
// their own, so that no two of them have faces in one plane.
import { hash } from "../../kit/gothic.js";
import { BASE_IN, BASE_TOP, BAY, cut, PIER, REC, REC_D, REC_H, TOP } from "./common.js";

/** A recess is a bay less its pier; the red apron under its windows is 1.0 m (panorama 4, from the bridge). */
export const REC_W = BAY - PIER, APRON = 1.3;
const RED = "frameRed";

/** What a bay holds, by rule: m, a wide window and a narrow one; w, one window of three lights; n, one narrow
 * recess; p, two narrow recesses; x, brick. The references show all of them, mixed (panoramas 2, 4, 67); which
 * bay has which is not read from them. */
function kindOf(h) { return h < 0.46 ? "m" : h < 0.68 ? "w" : h < 0.83 ? "n" : h < 0.97 ? "p" : "x"; }
const LAYOUT = {
  m: [[0, REC_W, [[0, 2.05, 1], [2.05, 2.4, 0], [2.4, REC_W, 1]]]],
  w: [[0, REC_W, [[0, REC_W, 1]]]],
  n: [[0, 1.7, [[0, 1.7, 1]]]],
  p: [[0, 1.4, [[0, 1.4, 1]]], [1.95, REC_W, [[0, 1.4, 1]]]],
  x: [],
};

/** The recesses of bay i (its first end at a) in row k: [[s0, s1, lights]] along the wall. `alt`: the bays
 * go wide and narrow by turns, the narrow recess beside the wide one before it (the west and south faces,
 * panoramas 2 and 11), one bay in ten of another kind; otherwise mixed. */
function recessesOf(seed, i, k, a, alt) {
  const own = hash(seed, i, k, 3) < (alt ? 0.1 : 0.3); // a storey that differs from its bay
  const kind = own ? kindOf(hash(seed, i, k, 4)) : alt ? (i % 2 ? "n" : "m") : kindOf(hash(seed, i, 1));
  const flip = alt && !own ? false : (own ? hash(seed, i, k, 6) : hash(seed, i, 5)) < 0.5;
  return LAYOUT[kind].map(([r0, r1, lights]) => {
    const [s0, s1] = flip ? [REC_W - r1, REC_W - r0] : [r0, r1];
    return [a + s0, a + s1, lights.map(([u0, u1, g]) => (flip ? [r1 - r0 - u1, r1 - r0 - u0, g] : [u0, u1, g]))];
  });
}

const D = -REC_D; // the back of a recess
/** What is in a recess s0 to s1 from y0 to y1: the red apron, and above it windows and red strips. */
function recess(boxes, w, s0, s1, lights, y0, y1, apron) {
  const sill = y0 + apron;
  boxes.add(RED, w.p, w, s0 - 0.03, s1 + 0.03, D - 0.1, D + 0.02, y0 - 0.03, sill);
  for (const [u0, u1, glazed] of lights) {
    if (!glazed) { boxes.add(RED, w.p, w, s0 + u0, s0 + u1, D - 0.1, D + 0.02, sill - 0.05, y1 + 0.03); continue; }
    // lights about a metre wide; the sheet behind shows between and round them as their frames
    const n = Math.max(1, Math.round((u1 - u0) / 1.0)), lw = (u1 - u0 - 0.07) / n;
    for (let j = 0; j < n; j++) boxes.add("glass", w.p, w, s0 + u0 + 0.07 + j * lw, s0 + u0 + (j + 1) * lw, D - 0.1, D - 0.04, sill + 0.07, y1 - 0.07);
  }
}

/**
 * The brick box's face on wall w, from `foot` to the parapet: rows of recesses in bays. `rows`: the recesses'
 * feet (A's three by default), `h` their height, `top` the parapet's. `blank`: stretches [s0, s1] with no
 * recess. `open`: holes in the face [{ s0, s1, y0, y1 }] (the portal): no skin and no sheet there. `ends`: how
 * far the skin runs past each end (into the next face at an inward corner).
 */
export function brickFace(boxes, w, seed, { blank = [], open = [], foot = BASE_TOP, rows: feet = REC, h = REC_H, top = TOP, apron = APRON, ends = [0, 0], margin = 1.6, alt = false } = {}) {
  const n = Math.floor((w.l - 2 * margin + PIER) / BAY), first = w.l / 2 - (n * BAY - PIER) / 2;
  const rows = [{ y0: foot, y1: feet[0], k: -1 }];
  feet.forEach((f, k) => rows.push({ y0: f, y1: f + h, k }, { y0: f + h, y1: k < feet.length - 1 ? feet[k + 1] : top, k: -1 }));
  const S0 = -ends[0], S1 = w.l + ends[1];
  for (const row of rows) {
    const mid = (row.y0 + row.y1) / 2;
    const holes = open.filter((o) => mid > o.y0 && mid < o.y1).map((o) => [o.s0, o.s1]);
    const gaps = [...holes];
    if (row.k >= 0) {
      for (let i = 0; i < n; i++) for (const [s0, s1, lights] of recessesOf(seed, i, row.k, first + i * BAY, alt)) {
        if (blank.some(([a, b]) => s1 > a && s0 < b)) continue;
        if (holes.some(([a, b]) => s1 > a - 0.5 && s0 < b + 0.5)) continue;
        recess(boxes, w, s0, s1, lights, row.y0, row.y1, apron);
        gaps.push([s0, s1]);
      }
      // the sheet the windows are set in, behind the row
      for (const [s0, s1] of cut(0.8, w.l - 0.8, holes.map(([a, b]) => [a - 0.4, b + 0.4]))) boxes.add("paint", w.p, w, s0, s1, D - 0.6, D - 0.06, row.y0 - 0.05, row.y1 + 0.05);
    }
    for (const [s0, s1] of cut(S0, S1, gaps)) boxes.add("brickTaupe", w.p, w, s0, s1, D - 0.02, 0, row.y0, row.y1);
  }
  return { n, first };
}

/**
 * A storey of pale tile on wall w from y0 to y1, its face `at` metres out of the wall's line (A's base stands
 * BASE_IN inside the brick box, the default). `win`: [foot, head] of its narrow windows, or null for a plain
 * wall. `frost`: the height of the pale lower light of each window (0: none). `open`: stretches [s0, s1] left
 * open. The face runs from `from` to `to` along the wall (by default from end to end, stopping where the next
 * face of the outline stands at a corner).
 */
export function paleFace(boxes, w, y0, y1, { from = null, to = null, open = [], win = null, frost = 0, pitch = 2.1, width = 1.1, at = -BASE_IN, ends = null } = {}) {
  const inset = -at;
  const lo = from ?? (ends ? -ends[0] : inset), hi = to ?? (ends ? w.l + ends[1] : w.l - inset);
  const add = (m, s0, s1, d0, d1, ya, yb) => boxes.add(m, w.p, w, s0, s1, d0 + at, d1 + at, ya, yb);
  for (const [a, b] of cut(lo, hi, open)) {
    if (b - a < 0.3) continue;
    const n = win ? Math.floor((b - a - 1.0) / pitch) : 0;
    if (n < 1) { add("stoneWarm", a, b, -0.6, 0, y0, y1); continue; }
    add("screenGrey", a + 0.5, b - 0.5, -1.05, -0.66, Math.max(y0, win[0] - 0.1), Math.min(y1, win[1] + 0.1));
    add("stoneWarm", a, b, -0.6, 0, y0, win[0]);
    add("stoneWarm", a, b, -0.6, 0, win[1], y1);
    const first = (a + b) / 2 - ((n - 1) * pitch) / 2;
    let last = a;
    for (let k = 0; k < n; k++) {
      const c = first + k * pitch, g0 = c - width / 2, g1 = c + width / 2;
      add("stoneWarm", last, g0, -0.6, 0, win[0], win[1]);
      last = g1;
      const split = frost ? win[0] + 0.06 + frost : win[0];
      if (frost) add("glassPale", g0 + 0.06, g1 - 0.06, -0.68, -0.62, win[0] + 0.06, split);
      add("glass", g0 + 0.06, g1 - 0.06, -0.68, -0.62, split + 0.06, win[1] - 0.06);
    }
    add("stoneWarm", last, b, -0.6, 0, win[0], win[1]);
  }
}

/** A way into a wing on wall w, `depth` metres deep from `front`: its two side walls and its ceiling at y1. */
export function way(boxes, w, depth, [s0, s1], y0, y1, material, front = -BASE_IN - 0.05) {
  boxes.add(material, w.p, w, s0 - 0.3, s0, -depth, front, y0, y1 + 0.3);
  boxes.add(material, w.p, w, s1, s1 + 0.3, -depth, front, y0, y1 + 0.3);
  boxes.add(material, w.p, w, s0, s1, -depth, front, y1, y1 + 0.3);
}
