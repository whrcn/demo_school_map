// The outer fronts of the two courtyard blocks A and B, all by one rule (panorama 10's close views of A's and B's
// south fronts; panorama 37 sees B's west and south fronts the same, panorama 19 A's north end): a base of two
// storeys behind a colonnade of square dark stone piers, glazed, with dark stone under the windows and at the
// upper floor's edge; a pale fascia; three storeys of loggias, their pale floor bands and rails running along the
// front, tall terracotta piers standing proud of the bands one a bay, the grey back wall with a door and window in
// each bay; over the roof band a tall dark grey band, set back, with small slits.
import { Boxes } from "../../kit/plan.js";
import {
  A, A_GAP, A_WEST, B, B_EAST, B_GAP, BASE, BAY, CORE, DW, FLOORS, FOOT, LOG, MEZZ, ROOFSLAB, TOP, backSpan, free,
  ringWalls,
} from "./common.js";

/** Whether two walls are the same (by their ends). */
const same = (w, v) => Math.hypot(w.p[0] - v.p[0], w.p[1] - v.p[1]) < 0.01 && Math.hypot(w.q[0] - v.q[0], w.q[1] - v.q[1]) < 0.01;

/** The front of wall k of ring: `gaps`, the stretches along it where the bridge block stands (no loggia there:
 * the base runs on under the bridge). */
function front(x, ring, k, gaps) {
  const w = ringWalls(ring)[k], l = w.l;
  const [b0, b1] = backSpan(ring, k, LOG + 0.1);
  const [t0, t1] = backSpan(ring, k, 0.8);
  // the piers' places: one a bay, the end ones 0.35 m from the corners
  const n = Math.max(1, Math.round((l - 0.7) / BAY)), bay = (l - 0.7) / n;
  const ps = Array.from({ length: n + 1 }, (_, j) => 0.35 + j * bay);
  const [c0, c1] = backSpan(ring, k, CORE - 0.15);
  const wide = gaps.map(([g0, g1]) => [g0 - 0.1, g1 + 0.1]);
  const clear = (s, h = 0) => gaps.every(([g0, g1]) => s + h <= g0 || s - h >= g1);

  // ---- the base: glazed behind the colonnade; dark stone under the windows and at the upper floor
  x.add("screenGrey", w.p, w, c0, c1, -(CORE - 0.05), -(CORE - 0.25), FOOT, 0.9);
  x.add("screenGrey", w.p, w, c0, c1, -(CORE - 0.05), -(CORE - 0.25), MEZZ - 0.45, MEZZ + 0.5);
  const m = Math.max(1, Math.round((l - 0.6) / 1.9));
  for (let i = 0; i <= m; i++) {
    const s = 0.3 + (i * (l - 0.6)) / m;
    x.add("iron", w.p, w, s - 0.04, s + 0.04, -(CORE - 0.01), -(CORE - 0.09), 0.85, BASE - 0.05);
  }
  for (const [j, p] of ps.entries()) {
    if (j % 2) continue;
    x.add("screenGrey", w.p, w, p - 0.55, p + 0.55, -1.3, -0.1, FOOT, BASE + 0.1);
  }

  // ---- the fascia and the loggia storeys, except where the bridge stands
  for (const [a, c] of free(0, l, gaps)) {
    x.add("stoneWarm", w.p, w, a, c, -(CORE - 0.05), 0, BASE, FLOORS[0] + 0.1);
    for (const f of FLOORS.slice(1)) x.add("stoneWarm", w.p, w, a, c, -(CORE - 0.05), 0, f - 0.42, f + 0.1);
    x.add("stoneWarm", w.p, w, a, c, -(CORE - 0.05), 0, ROOFSLAB - 0.55, ROOFSLAB);
    // the rails: a top rail and a lower one, running behind the piers' faces
    for (const f of FLOORS) {
      x.add("iron", w.p, w, a, c, -0.14, -0.08, f + 1.02, f + 1.1);
      x.add("iron", w.p, w, a, c, -0.13, -0.09, f + 0.45, f + 0.5);
    }
  }
  // the back wall: over each door, and between the doors of two bays
  const levels = [...FLOORS, ROOFSLAB];
  for (let r = 0; r < FLOORS.length; r++) {
    const f = levels[r], ceil = levels[r + 1] - 0.42;
    for (const [a, c] of free(b0, b1, wide)) x.add("screenGrey", w.p, w, a, c, -(LOG + 0.25), -LOG, f + 2.75, ceil + 0.05);
    const doors = ps.slice(0, -1).map((p) => p + bay / 2);
    const edges = [b0, ...doors.flatMap((d) => [d - DW / 2, d + DW / 2]), b1];
    for (let i = 0; i + 1 < edges.length; i += 2) {
      for (const [a, c] of free(Math.max(b0, edges[i]), Math.min(b1, edges[i + 1]), wide)) {
        if (c - a > 0.05) x.add("screenGrey", w.p, w, a, c, -(LOG + 0.25), -LOG, f + 0.05, f + 2.8);
      }
    }
    for (const d of doors) {
      if (!clear(d, DW / 2) || d - DW / 2 < b0 || d + DW / 2 > b1) continue;
      // the door's frame: a mullion and a transom
      x.add("iron", w.p, w, d - 0.04, d + 0.04, -(CORE - 0.01), -(CORE - 0.1), f + 0.1, f + 2.75);
      x.add("iron", w.p, w, d - DW / 2 + 0.02, d + DW / 2 - 0.02, -(CORE - 0.01), -(CORE - 0.1), f + 2.15, f + 2.23);
    }
  }
  // the terracotta piers, proud of the bands, from the fascia to the roof band
  for (const p of ps) if (clear(p, 0.3)) x.add("frameRed", w.p, w, p - 0.3, p + 0.3, -0.45, 0.2, FLOORS[0] - 0.05, ROOFSLAB - 0.1);
  // the dark band round the roof, set back, with a small slit over every other bay
  for (const [a, c] of free(t0, t1, wide)) x.add("screenGrey", w.p, w, a, c, -1.6, -0.8, ROOFSLAB - 0.05, TOP);
  for (const [j, p] of ps.entries()) {
    const s = p + bay / 2;
    if (j % 2 || j === n || !clear(s, 0.2) || s < t0 + 0.3 || s > t1 - 0.3) continue;
    x.add("iron", w.p, w, s - 0.15, s + 0.15, -0.82, -0.76, TOP - 1.7, TOP - 0.7);
  }
}

export function loggias(b) {
  const x = new Boxes();
  for (const ring of [A, B]) {
    ringWalls(ring).forEach((w, k) => {
      const gaps = same(w, B_EAST) ? [B_GAP] : same(w, A_WEST) ? [A_GAP] : [];
      front(x, ring, k, gaps);
    });
  }
  x.flush(b);
}
