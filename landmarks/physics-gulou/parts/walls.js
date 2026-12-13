// The walls (192): grey render from a low grey base to the eave. Broad piers stand the full height on the
// outline's line; between them the recessed strips hold the windows, with a panel under each row, a thin sill
// band standing out at each sill and a narrow mullion strip between each pair of windows. The east side's
// ground storey between the porch's middle columns is the glazed entrance (porch.js). Every side has the same
// rule; only the east side's middle is seen (192).
import { Boxes, inset, prism } from "../../kit/plan.js";
import { BACK, ENT_TOP, FLOOR0, FOOT, MULL, RECESS, RING, ROWS, SILL_OUT, TOP, WALLS, windowsOf } from "./common.js";

const WALL = "renderGrey", BASE = "grey";

export function walls(b) {
  // the grey base, 0.06 m proud of the piers, up to the ground floor
  prism(b, inset(RING, -0.06), FOOT, FLOOR0, BASE);

  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    for (const [a, c] of f.piers) {
      // the pier over the glazed entrance stands from its head only
      const ent = f.strips.some((st) => st.entrance && Math.abs(st.b - a) < 0.01) && f.strips.some((st) => st.entrance && Math.abs(st.a - c) < 0.01);
      add(WALL, a, c, BACK, 0, ent ? ENT_TOP : FLOOR0 - 0.15, TOP);
    }
    for (const st of f.strips) {
      const s0 = st.a - 0.02, s1 = st.b + 0.02;
      // the panels: under the first row, between the rows, over the last
      const levels = [[FLOOR0 - 0.15, ROWS[0][0]], ...ROWS.slice(1).map((r, k) => [ROWS[k][1], r[0]]), [ROWS[ROWS.length - 1][1], TOP]];
      for (const [k, [y0, y1]] of levels.entries()) {
        if (st.entrance && k === 0) continue;
        add(WALL, s0, s1, BACK, RECESS, st.entrance && k === 1 ? ENT_TOP : y0, y1);
      }
      // the sill bands and the mullion strips
      const m = (st.a + st.b) / 2;
      for (const [k, [y0, y1]] of ROWS.entries()) {
        if (st.entrance && k === 0) continue;
        add(WALL, s0, s1, BACK, SILL_OUT, y0 - 0.16, y0 - 0.04);
        if (windowsOf(st).length === 2) add(WALL, m - MULL / 2, m + MULL / 2, BACK, RECESS, y0 - 0.05, y1 + 0.05);
      }
    }
  }
  bx.flush(b);
}
