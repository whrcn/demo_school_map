// The two kinds of wall the building is made of, drawn along any wall of the outline (not a part: the parts call
// these). Depths are metres out of the wall's line (negative: inside the outline).
//   greyFace: the mid-grey skin (smooth grey tiles or render in the photographs, not brick) with few, square-cut windows set back in it.
//   curtain: a glass wall on a grid of silver-grey mullions, its panes some dark, some pale.
import { hash } from "../../kit/gothic.js";
import { cut, FLOORS, FOOT, SKIN, TOP } from "./common.js";

/** The grey walls' windows (panoramas 48 and 12: the north block's front and north face, the south block's
 * front): about 1.8 m wide and 2.2 m tall, their sills 1.3 m over a floor, few and far between. Where they
 * stand is by rule: places every PITCH metres, one of them glazed in a storey when the hash says so. */
export const WIN = { w: 1.8, sill: 1.3, h: 2.2, pitch: 6.0, share: 0.5 };

/** The windows of wall w by the rule, between `from` and `to`: [{ s0, s1, y0, y1 }]. */
export function windowsOf(w, seed, from, to, floors = FLOORS) {
  const n = Math.floor((to - from - 2.4) / WIN.pitch) + 1;
  if (n < 1) return [];
  const first = (from + to) / 2 - ((n - 1) * WIN.pitch) / 2, out = [];
  for (let i = 0; i < n; i++) for (const f of floors) {
    if (hash(seed, i, f) >= WIN.share) continue;
    const c = first + i * WIN.pitch + (hash(seed, i, f, 2) - 0.5) * 1.6;
    out.push({ s0: c - WIN.w / 2, s1: c + WIN.w / 2, y0: f + WIN.sill, y1: f + WIN.sill + WIN.h });
  }
  return out;
}

/** A window in the opening o of wall w: dark glass 0.3 m back, one dark grey mullion and one transom. */
function pane(boxes, w, o) {
  boxes.add("glass", w.p, w, o.s0 - 0.05, o.s1 + 0.05, -0.36, -0.32, o.y0 - 0.05, o.y1 + 0.05);
  const c = (o.s0 + o.s1) / 2, t = o.y0 + (o.y1 - o.y0) * 0.68;
  boxes.add("screenGrey", w.p, w, c - 0.04, c + 0.04, -0.37, -0.28, o.y0 - 0.03, o.y1 + 0.03);
  boxes.add("screenGrey", w.p, w, o.s0 - 0.03, o.s1 + 0.03, -0.37, -0.29, t, t + 0.07);
}

/**
 * The grey skin of wall w from `from` to `to` along it and from y0 to y1, with openings: `wins` (glazed by
 * `pane`) and `open` ({ s0, s1, y0, y1 }: left empty for whatever the part puts there).
 */
export function greyFace(boxes, w, { from = 0, to = w.l, y0 = FOOT, y1 = TOP, wins = [], open = [] } = {}) {
  const holes = [...wins, ...open];
  const ys = [...new Set([y0, y1, ...holes.flatMap((o) => [o.y0, o.y1])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
  for (let k = 0; k < ys.length - 1; k++) {
    const a = ys[k], b = ys[k + 1], mid = (a + b) / 2;
    const gaps = holes.filter((o) => o.y0 < mid && o.y1 > mid).map((o) => [o.s0, o.s1]);
    for (const [s0, s1] of cut(from, to, gaps)) boxes.add("grey", w.p, w, s0, s1, -SKIN, 0, a, b);
  }
  for (const o of wins) pane(boxes, w, o);
}

/**
 * A curtain wall on wall w from s0 to s1 and y0 to y1, its glass `d` out of the wall's line: panes `col` wide
 * and `row` tall between grey mullions; by the hash about a quarter of the panes pale (the sky in them, or a
 * blind behind), and the row at each floor in `floors` an opaque dark grey spandrel.
 */
export function curtain(boxes, w, seed, s0, s1, y0, y1, { d = -0.5, col = 1.5, row = 0.98, floors = [], pale = 0.28 } = {}) {
  const nc = Math.max(1, Math.round((s1 - s0) / col)), cw = (s1 - s0) / nc;
  const nr = Math.max(1, Math.round((y1 - y0) / row)), rh = (y1 - y0) / nr;
  for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
    const ya = y0 + j * rh, yb = ya + rh, a = s0 + i * cw;
    const spandrel = floors.some((f) => f > ya - 0.01 && f < yb + 0.01);
    const m = spandrel ? "screenGrey" : hash(seed, i, j) < pale ? "glassPale" : "glass";
    boxes.add(m, w.p, w, a, a + cw, d - (spandrel ? 0.06 : 0.04), d - (spandrel ? 0.02 : 0), ya, yb);
  }
  // the mullions and transoms stand 0.12 m proud of the glass
  for (let i = 0; i <= nc; i++) boxes.add("screenSilver", w.p, w, s0 + i * cw - 0.05, s0 + i * cw + 0.05, d - 0.1, d + 0.12, y0 - 0.02, y1 + 0.02);
  for (let j = 0; j <= nr; j++) boxes.add("screenSilver", w.p, w, s0 - 0.03, s1 + 0.03, d - 0.09, d + 0.11, y0 + j * rh - 0.05, y0 + j * rh + 0.05);
}
