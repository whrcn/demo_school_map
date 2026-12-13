// The windows' frames, on every wall: dark red timber set back in the opening before the glass (252, p91).
// 252 shows tall sash windows of two lights: a frame, an upright between the lights, a rail where the two
// sashes meet a little above the middle, and one bar across each sash.
import { Boxes } from "../../kit/plan.js";
import { ROWS, WALLS } from "./common.js";
import { COLUMNS } from "./layout.js";

export function windows(b) {
  const bx = new Boxes(), F = 0.07, M = 0.045, RED = "paintRed";
  WALLS.forEach((w, i) => {
    for (const c of COLUMNS[i]) for (const r of c.rows) {
      const [sill, head] = ROWS[r];
      const bar = (s0, s1, y0, y1) => bx.add(RED, w.p, w, s0, s1, -0.23, -0.15, y0, y1);
      bar(c.s0 - 0.02, c.s0 + F, sill - 0.02, head + 0.02);
      bar(c.s1 - F, c.s1 + 0.02, sill - 0.02, head + 0.02);
      bar(c.s0 + F, c.s1 - F, sill - 0.02, sill + F);
      bar(c.s0 + F, c.s1 - F, head - F, head + 0.02);
      const rail = sill + 0.55 * (head - sill);
      bar(c.s0 + F, c.s1 - F, rail - M, rail + M);
      const m = (c.s0 + c.s1) / 2;
      bar(m - M / 2, m + M / 2, sill + F, rail - M);
      bar(m - M / 2, m + M / 2, rail + M, head - F);
      for (const y of [(sill + rail) / 2, (rail + head) / 2]) bar(c.s0 + F, c.s1 - F, y - M / 3, y + M / 3);
    }
  });
  bx.flush(b);
}
