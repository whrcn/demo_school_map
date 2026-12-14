// The windows' frames: dark red timber set back in the openings before the glass (066, 063).
// 066: the ground windows are upright, of two lights with two rails across; the upper windows fill a bay in
// three lights, each with a lattice of thin bars in a band at its top over a rail. 063, 197, 198: the middle
// block's are the same kind, two, three or four lights to a bay (layout.js).
import { Boxes } from "../../kit/plan.js";
import { CROSS_WALLS, MID_WALLS, ROW1, ROW2, ROW3 } from "./common.js";
import { LOWER, UPPER } from "./layout.js";

const RED = "paintRed", F = 0.08, M = 0.05;

export function windows(b) {
  const bx = new Boxes();
  const draw = (w, s0, s1, [sill, head], lights, top) => {
    const bar = (a, c, y0, y1) => bx.add(RED, w.p, w, a, c, -0.23, -0.15, y0, y1);
    bar(s0 - 0.02, s0 + F, sill - 0.02, head + 0.02);
    bar(s1 - F, s1 + 0.02, sill - 0.02, head + 0.02);
    bar(s0 + F, s1 - F, sill - 0.02, sill + F);
    bar(s0 + F, s1 - F, head - F, head + 0.02);
    const step = (s1 - s0) / lights;
    for (let k = 1; k < lights; k++) { const m = s0 + k * step; bar(m - M, m + M, sill + F, head - F); }
    if (top) {
      // the rail under the lattice, and the lattice: an upright and a bar across in each light
      const rail = head - top;
      bar(s0 + F, s1 - F, rail - M, rail + M);
      bar(s0 + F, s1 - F, (rail + head) / 2 - M / 3, (rail + head) / 2 + M / 3);
      for (let k = 0; k < lights; k++) { const m = s0 + (k + 0.5) * step; bar(m - M / 3, m + M / 3, rail + M, head - F); }
      // the casements below: a bar across at their middle
      bar(s0 + F, s1 - F, (sill + rail) / 2 - M / 3, (sill + rail) / 2 + M / 3);
    } else {
      for (const q of [0.38, 0.7]) { const y = sill + q * (head - sill); bar(s0 + F, s1 - F, y - M / 2, y + M / 2); }
    }
  };
  CROSS_WALLS.forEach((w, i) => {
    for (const [s0, s1] of LOWER[i].low) draw(w, s0, s1, ROW1, 2, 0);
    for (const [s0, s1, n] of LOWER[i].up) draw(w, s0, s1, ROW2, n, 0.75);
  });
  MID_WALLS.forEach((w, i) => {
    for (const [s0, s1, n] of UPPER[i].up) draw(w, s0, s1, ROW3, n, 0.6);
  });
  bx.flush(b);
}
