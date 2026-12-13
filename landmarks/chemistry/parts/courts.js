// The walls of the two courts, which no reference shows: drawn plainly, grey walls with a window in each bay of
// every storey, the storeys the fronts' (the base's two and the loggias' three), a parapet round the roof. And
// the rule of punched windows that the courts, C and E share.
import { Boxes } from "../../kit/plan.js";
import { A_COURT, B_COURT, COURT_CORE, FLOORS, FOOT, MEZZ, ROOFSLAB, ringWalls } from "./common.js";

/**
 * A wall of punched windows in `material`, from `foot` to `top`, COURT_CORE deep in front of the glass: `rows`, the
 * windows' sills and heads [[sill, head, width], ...]; one window `ww` wide (or the row's own width) in each bay of about `bay`; an iron mullion
 * in each window wider than 1.2 m.
 */
export function punched(x, w, { rows, top, material = "grey", bay = 3.8, ww = 1.8, s0 = 0, s1 = w.l, foot = FOOT }) {
  const D = COURT_CORE - 0.02;
  const n = Math.max(1, Math.round((s1 - s0) / bay)), step = (s1 - s0) / n;
  let y = foot;
  for (const [a, c] of rows) {
    x.add(material, w.p, w, s0, s1, -D, 0, y, a);
    y = c;
  }
  x.add(material, w.p, w, s0, s1, -D, 0, y, top);
  for (const [a, c, wr = ww] of rows) {
    const mids = Array.from({ length: n }, (_, j) => s0 + (j + 0.5) * step);
    const edges = [s0, ...mids.flatMap((m) => [m - wr / 2, m + wr / 2]), s1];
    for (let i = 0; i + 1 < edges.length; i += 2) if (edges[i + 1] - edges[i] > 0.01) x.add(material, w.p, w, edges[i], edges[i + 1], -D, 0, a - 0.02, c + 0.02);
    if (wr > 1.2) for (const m of mids) x.add("iron", w.p, w, m - 0.04, m + 0.04, -(COURT_CORE - 0.01), -(COURT_CORE - 0.08), a + 0.01, c - 0.01);
  }
}

/** The courts' storeys: the base's two, then the loggias' three. */
const ROWS = [[0.9, 3.7], [MEZZ + 0.9, MEZZ + 3.7], ...FLOORS.map((f) => [f + 0.9, f + 3.1])];

export function courts(b) {
  const x = new Boxes();
  for (const court of [A_COURT, B_COURT]) for (const w of ringWalls(court)) punched(x, w, { rows: ROWS, top: ROOFSLAB + 0.9, foot: FOOT - 0.05 });
  x.flush(b);
}
