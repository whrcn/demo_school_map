// The walls' faces, drawn along the outline's own lines by one rule (panoramas 41 and 92): a pale warm grey wall
// of small tiles laid like brick, two storeys of recessed openings on a regular rhythm, each opening a window with
// thin dark frames and, in most, a dark grey tiled panel beside the window in the same opening; at the top a
// plain parapet under a dark grey coping that stands a little proud. Only the south front is seen; the other
// faces are drawn by the same rule.
import { Boxes } from "../../kit/plan.js";
import { hash } from "../../kit/gothic.js";
import {
  BAY, COPE, CORE, WALL_MAT, ENTRY, FOOT, GROUND_WIN, OPEN, PANEL, PANEL_BACK, TOP, UPPER_WIN, WALL, WALL_BACK, WELL_WALLS,
  W_COPE, W_ROOF, W_TOP, W_UPPER_WIN,
} from "./common.js";

/** The plain wall at each end of a face, before the first opening. */
const M = 1.2;
/** The coping: how far it stands proud of the wall, and runs on past each end of a face. */
const PROUD = 0.08, RUN = 0.08;
/** The frames: their width, and their depth in the opening (their back inside the glass). */
const FW = 0.06, F0 = -(CORE + 0.02), F1 = -(CORE - 0.06);

/** The openings' middles along a wall from s0 to s1: as many bays of about BAY as fit, centred. */
function bays(s0, s1) {
  const n = Math.max(0, Math.floor((s1 - s0 - 2 * M - OPEN) / BAY) + 1);
  const mid = (s0 + s1) / 2;
  return Array.from({ length: n }, (_, j) => mid + (j - (n - 1) / 2) * BAY);
}

/** One opening from u to v and from a to c: a window, or a window and a dark tiled panel side by side (chosen by
 * rule from the wall's seed, the storey and the bay: panorama 41 shows about two in three openings with a panel,
 * on either side). */
function opening(x, w, u, v, a, c, seed) {
  const h = hash(seed, u, a);
  let g0 = u, g1 = v;
  if (h < 0.66) {
    const left = h < 0.33, m = (u + v) / 2;
    const [p0, p1] = left ? [u - 0.05, m] : [m, v + 0.05];
    x.add("brickTaupe", w.p, w, p0, p1, PANEL_BACK, -PANEL, a - 0.05, c + 0.05);
    [g0, g1] = left ? [m, v] : [u, m];
  }
  // the opening's reveals lined in dark grey metal, standing a little proud as a thin surround (panorama 92)
  const line = (s0, s1, y0, y1) => x.add("screenGrey", w.p, w, s0, s1, -(CORE - 0.02), 0.03, y0, y1);
  line(u - 0.06, u + 0.04, a - 0.06, c + 0.06);
  line(v - 0.04, v + 0.06, a - 0.06, c + 0.06);
  line(u - 0.06, v + 0.06, a - 0.06, a + 0.04);
  line(u - 0.06, v + 0.06, c - 0.04, c + 0.06);
  const frame = (s0, s1, y0, y1) => x.add("iron", w.p, w, s0, s1, F0, F1, y0, y1);
  // the frame round the window, its ends run into the wall and the panel
  frame(g0 - 0.03, g0 + FW, a - 0.03, c + 0.03);
  frame(g1 - FW, g1 + 0.03, a - 0.03, c + 0.03);
  frame(g0, g1, a - 0.03, a + FW);
  frame(g0, g1, c - FW, c + 0.03);
  // a transom at two thirds, and a mullion when the window is wide
  const t = a + 0.66 * (c - a);
  frame(g0, g1, t - FW / 2, t + FW / 2);
  if (g1 - g0 > 1.6) frame((g0 + g1) / 2 - FW / 2, (g0 + g1) / 2 + FW / 2, a, c);
}

/**
 * One wall from s0 to s1 along it, from y0 to the coping's foot `cope`, the coping to `top`. `rows`: the window
 * bands [a, c] (none: a plain wall); `gaps`: [g0, g1, head] stretches with no wall under head (the entrance).
 */
function face(x, w, { s0 = 0, s1 = w.l, y0 = FOOT, cope = COPE, top = TOP, rows = [], gaps = [], back = WALL_BACK, seed = 0 }) {
  const ms = bays(s0, s1).map((m) => [m - OPEN / 2, m + OPEN / 2]);
  const inGap = (u, v, y) => gaps.some(([g0, g1, head]) => u < g1 && v > g0 && y < head);
  // the bands between the rows of windows, from y0 to the coping (into it a little)
  const ys = [y0, ...rows.flat(), cope + 0.05];
  const solid = (u, v, a, c) => {
    // a stretch of wall, less any gap it crosses below the gap's head
    let parts = [[u, v]];
    for (const [g0, g1, head] of gaps) {
      if (a >= head) continue;
      parts = parts.flatMap(([p, q]) => (g1 <= p || g0 >= q ? [[p, q]] : [[p, g0], [g1, q]].filter(([e, f]) => f - e > 0.01)));
      if (c > head) x.add(WALL_MAT, w.p, w, Math.max(u, g0), Math.min(v, g1), back, 0, head, c);
    }
    for (const [p, q] of parts) x.add(WALL_MAT, w.p, w, p, q, back, 0, a, c);
  };
  for (let k = 0; k + 1 < ys.length; k += 2) solid(s0, s1, ys[k], ys[k + 1]);
  for (const [r, [a, c]] of rows.entries()) {
    const open = ms.filter(([u, v]) => !inGap(u, v, a));
    const edges = [s0, ...open.flat(), s1];
    for (let i = 0; i + 1 < edges.length; i += 2) solid(edges[i], edges[i + 1], a, c);
    for (const [u, v] of open) opening(x, w, u, v, a, c, seed * 10 + r);
  }
  // the coping
  x.add("screenGrey", w.p, w, s0 - RUN, s1 + RUN, back - 0.05, PROUD, cope, top);
}

const MAIN_ROWS = [GROUND_WIN, UPPER_WIN];
const WEST_ROWS = [GROUND_WIN, W_UPPER_WIN];

export function walls(b) {
  const x = new Boxes();
  const W = WALL;
  const e = ENTRY.s;
  // the main block: the south front with the entrance's recessed glass under the canopy (entrance.js)
  face(x, W.south, { rows: MAIN_ROWS, gaps: [[e - ENTRY.w / 2, e + ENTRY.w / 2, GROUND_WIN[1]]], seed: 1 });
  face(x, W.east, { rows: MAIN_ROWS, seed: 2 });
  face(x, W.north, { rows: MAIN_ROWS, seed: 3 });
  face(x, W.courtN, { rows: MAIN_ROWS, seed: 4 });
  face(x, W.courtE, { rows: MAIN_ROWS, seed: 5 });
  face(x, W.courtS, { rows: MAIN_ROWS, seed: 6 });
  for (const [k, w] of WELL_WALLS.entries()) face(x, w, { rows: MAIN_ROWS, seed: 7 + k });
  // the main block's west faces over the west wing's roof: plain, standing a little into the west wing below
  for (const w of [W.westN, W.westS]) face(x, w, { y0: W_ROOF - 0.6, back: WALL_BACK, rows: [], seed: 0 });
  for (const w of [W.westN, W.westS]) x.add(WALL_MAT, w.p, w, 0, w.l, -0.1, 0.35, W_ROOF - 0.6, W_TOP - 0.3);
  // the west wing, lower, its upper windows shorter
  const low = { cope: W_COPE, top: W_TOP, rows: WEST_ROWS };
  face(x, W.wSouth, { ...low, seed: 11 });
  face(x, W.wWest, { ...low, seed: 12 });
  face(x, W.wNorth, { ...low, seed: 13 });
  face(x, W.wCourt, { ...low, seed: 14 });
  x.flush(b);
}
