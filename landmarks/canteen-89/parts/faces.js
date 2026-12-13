// The kinds of wall the building is made of, drawn along any frame { p, t, n } (not a part: the parts call
// these). Along a frame, a is metres from p along t, d metres out along n (negative: behind the face's line).
//   skin: a wall of one material with openings cut in it, glazed ones set back with a mullion and a transom.
//   slitsOf: the grey walls' tall narrow windows, placed by rule.
//   curtain: a glass wall on a grid of grey mullions, a dark spandrel at each floor.
import { hash } from "../../kit/gothic.js";
import { cut, SKIN } from "./common.js";

/** The grey walls' windows (panorama 62: the grey block's front, flush with the slab, beside the porch): tall narrow
 * slits about 0.6 m wide and 4 m tall, in three tiers one over another, staggered. Where they stand is by rule:
 * places every PITCH metres, each tier glazed at a place when the hash says so. */
export const SLIT = { w: 0.6, h: 3.8, tiers: [0.8, 5.0, 9.2], pitch: 6.0, share: 0.45 };

/** The slits of a wall by the rule, between `from` and `to` along it: [{ a0, a1, y0, y1 }]. */
export function slitsOf(seed, from, to, tiers = SLIT.tiers) {
  const n = Math.floor((to - from - 2) / SLIT.pitch) + 1;
  if (n < 1) return [];
  const first = (from + to) / 2 - ((n - 1) * SLIT.pitch) / 2, out = [];
  for (let i = 0; i < n; i++) for (const y of tiers) {
    if (hash(seed, i, y) >= SLIT.share) continue;
    const c = first + i * SLIT.pitch + (hash(seed, i, y, 2) - 0.5) * 1.2;
    out.push({ a0: c - SLIT.w / 2, a1: c + SLIT.w / 2, y0: y, y1: y + SLIT.h });
  }
  return out;
}

/** A window in the opening o of a wall whose face is at d1: dark glass 0.3 m back, one dark grey mullion when it
 * is wide, one transom when it is tall. */
export function pane(boxes, fr, o, d1 = 0) {
  boxes.add("glass", fr.p, fr, o.a0 - 0.05, o.a1 + 0.05, d1 - 0.34, d1 - 0.3, o.y0 - 0.05, o.y1 + 0.05);
  if (o.a1 - o.a0 > 1.0) {
    const c = (o.a0 + o.a1) / 2;
    boxes.add("screenGrey", fr.p, fr, c - 0.04, c + 0.04, d1 - 0.35, d1 - 0.26, o.y0 - 0.03, o.y1 + 0.03);
  }
  if (o.y1 - o.y0 > 1.6) {
    const t = o.y0 + (o.y1 - o.y0) * 0.7;
    boxes.add("screenGrey", fr.p, fr, o.a0 - 0.03, o.a1 + 0.03, d1 - 0.35, d1 - 0.27, t, t + 0.07);
  }
}

/**
 * A skin of `material` on frame fr from a0 to a1 along it and y0 to y1, from d0 to d1 out of its line, with
 * openings: `wins` (glazed by `pane`) and `open` (left empty for whatever the part puts there).
 */
export function skin(boxes, material, fr, a0, a1, y0, y1, { d0 = -SKIN, d1 = 0, wins = [], open = [] } = {}) {
  const holes = [...wins, ...open];
  const ys = [...new Set([y0, y1, ...holes.flatMap((o) => [o.y0, o.y1])])].filter((y) => y >= y0 && y <= y1).sort((p, q) => p - q);
  for (let k = 0; k < ys.length - 1; k++) {
    const lo = ys[k], hi = ys[k + 1], mid = (lo + hi) / 2;
    const gaps = holes.filter((o) => o.y0 < mid && o.y1 > mid).map((o) => [o.a0, o.a1]);
    for (const [s0, s1] of cut(a0, a1, gaps)) boxes.add(material, fr.p, fr, s0, s1, d0, d1, lo, hi);
  }
  for (const o of wins) pane(boxes, fr, o, d1);
}

/**
 * A curtain wall on frame fr from a0 to a1 and y0 to y1, its glass at `d`: panes `col` wide and `row` tall
 * between grey mullions; by the hash some panes pale (the sky in them, or a blind), and the row at each floor
 * in `floors` an opaque dark grey spandrel.
 */
export function curtain(boxes, fr, seed, a0, a1, y0, y1, { d = -0.3, col = 1.8, row = 1.35, floors = [], pale = 0.3 } = {}) {
  const nc = Math.max(1, Math.round((a1 - a0) / col)), cw = (a1 - a0) / nc;
  const nr = Math.max(1, Math.round((y1 - y0) / row)), rh = (y1 - y0) / nr;
  for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
    const ya = y0 + j * rh, yb = ya + rh, a = a0 + i * cw;
    const spandrel = floors.some((f) => f > ya - 0.01 && f < yb + 0.01);
    const m = spandrel ? "screenGrey" : hash(seed, i, j) < pale ? "glassPale" : "glass";
    boxes.add(m, fr.p, fr, a, a + cw, d - (spandrel ? 0.06 : 0.04), d - (spandrel ? 0.02 : 0), ya, yb);
  }
  // the mullions and transoms stand 0.12 m proud of the glass
  for (let i = 0; i <= nc; i++) boxes.add("screenSilver", fr.p, fr, a0 + i * cw - 0.05, a0 + i * cw + 0.05, d - 0.1, d + 0.12, y0 - 0.02, y1 + 0.02);
  for (let j = 0; j <= nr; j++) boxes.add("screenSilver", fr.p, fr, a0 - 0.03, a1 + 0.03, d - 0.09, d + 0.11, y0 + j * rh - 0.05, y0 + j * rh + 0.05);
}
