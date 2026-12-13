// The windows' frames, on every wall.
import { Boxes } from "../../kit/plan.js";
import { ROWS } from "./common.js";
import { COLUMNS, WALLS } from "./layout.js";

/** The windows' frames: dark red timber (168, 101), set back in the wall before the glass. A wide window has
 * three lights, a narrow one two, and each a bar across, about a third down from its head. */
export function windows(b) {
  const bx = new Boxes(), F = 0.07, M = 0.05, RED = "paintRed";
  WALLS.forEach((w, i) => {
    for (const c of COLUMNS[i]) for (const r of c.rows) {
      const [sill, head] = ROWS[r];
      const bar = (s0, s1, y0, y1) => bx.add(RED, w.p, w, s0, s1, -0.24, -0.14, y0, y1);
      bar(c.s0 - 0.02, c.s0 + F, sill - 0.02, head + 0.02);
      bar(c.s1 - F, c.s1 + 0.02, sill - 0.02, head + 0.02);
      bar(c.s0 + F, c.s1 - F, sill - 0.02, sill + F);
      bar(c.s0 + F, c.s1 - F, head - F, head + 0.02);
      const cross = sill + 0.7 * (head - sill);
      bar(c.s0 + F, c.s1 - F, cross - M / 2, cross + M / 2);
      for (let k = 1; k < c.lights; k++) {
        const m = c.s0 + (k * (c.s1 - c.s0)) / c.lights;
        bar(m - M / 2, m + M / 2, sill + F, cross - M / 2);
        bar(m - M / 2, m + M / 2, cross + M / 2, head - F);
      }
    }
  });
  bx.flush(b);
}
