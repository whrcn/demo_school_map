// The columns of windows of the main block and the wings (191): in each, three windows of dark grey steel
// frames, three lights wide with a transom, set back in the brick, and pale panels between them, a little less
// deep; under each column a low window in the base.
import { Boxes } from "../../kit/plan.js";
import { BASE_W, BASEWIN, ROWS, SKIN, WALLS, WIN_W } from "./common.js";

const FRAME = "screenGrey", GLASS = "glass", PALE = "claddingPale";
/** Depths out of the brick's face (negative: into it): the pale panels' face, the frames, the glass. */
const PANEL = -0.1, F0 = -0.26, F1 = -0.15, G0 = -0.23, G1 = -0.21;
/** The base stands 0.06 m proud of the brick; its low windows' glass and frames are measured from there. */
const BASE = 0.06;

export function windows(b) {
  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    for (const s of f.cols) {
      const s0 = s - WIN_W / 2, s1 = s + WIN_W / 2;
      // the pale panels between the rows, ending 0.02 m inside the brick each side
      for (let k = 0; k + 1 < ROWS.length; k++) add(PALE, s0 - 0.02, s1 + 0.02, -SKIN + 0.02, PANEL, ROWS[k][1], ROWS[k + 1][0]);
      for (const [y0, y1] of ROWS) {
        add(GLASS, s0, s1, G0, G1, y0, y1);
        // the frame round the window, two mullions, a transom 0.6 m under the head
        const bar = (a, c, ya, yb) => add(FRAME, a, c, F0, F1, ya, yb);
        bar(s0 - 0.01, s1 + 0.01, y0 - 0.01, y0 + 0.08);
        bar(s0 - 0.01, s1 + 0.01, y1 - 0.08, y1 - 0.01);
        bar(s0 - 0.01, s0 + 0.08, y0 + 0.08, y1 - 0.08);
        bar(s1 - 0.08, s1 + 0.01, y0 + 0.08, y1 - 0.08);
        for (const t of [1 / 3, 2 / 3]) { const m = s0 + WIN_W * t; bar(m - 0.03, m + 0.03, y0 + 0.08, y1 - 0.08); }
        bar(s0 + 0.08, s1 - 0.08, y1 - 0.66, y1 - 0.6);
      }
      // the low window in the base
      const v0 = s - BASE_W / 2, v1 = s + BASE_W / 2;
      add(GLASS, v0, v1, BASE - 0.2, BASE - 0.18, BASEWIN[0], BASEWIN[1]);
      for (const m of [v0 + BASE_W / 3, v0 + (2 * BASE_W) / 3]) add(FRAME, m - 0.03, m + 0.03, BASE - 0.19, BASE - 0.13, BASEWIN[0] - 0.02, BASEWIN[1] + 0.02);
    }
  }
  bx.flush(b);
}
