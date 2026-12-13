// The windows (192): steel windows of small panes in pale frames, set back in the recessed strips: in each
// strip a pair, three lights across with a transom and a glazing bar across the lower lights; over the
// entrance one wide window of six lights in each of the two middle strips. No window of the other sides is seen: they follow the same rule.
import { Boxes } from "../../kit/plan.js";
import { F0, F1, G0, G1, ROWS, TRANSOM, WALLS, windowsOf } from "./common.js";

const FRAME = "paint", GLASS = "glass";

export function windows(b) {
  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    for (const st of f.strips) {
      for (const [k, [y0, y1]] of ROWS.entries()) {
        if (st.entrance && k === 0) continue;
        // the glass, from pier to pier behind the mullion strip, its edges inside the walls
        add(GLASS, st.a - 0.01, st.b + 0.01, G0, G1, y0 - 0.02, y1 + 0.02);
        // the frames' sill, head and transom run from pier to pier (through the mullion strip, hidden in it);
        // the windows' sides are the piers' and the strip's own edges
        const bar = (a, c, ya, yb) => add(FRAME, a, c, F0, F1, ya, yb);
        bar(st.a - 0.03, st.b + 0.03, y0 - 0.01, y0 + 0.07);
        bar(st.a - 0.03, st.b + 0.03, y1 - 0.07, y1 + 0.01);
        bar(st.a - 0.03, st.b + 0.03, y1 - TRANSOM - 0.03, y1 - TRANSOM + 0.03);
        // a glazing bar across the middle of the lower lights (192: small panes)
        const mid = (y0 + y1 - TRANSOM) / 2;
        bar(st.a - 0.03, st.b + 0.03, mid - 0.02, mid + 0.02);
        for (const [s0, s1, n] of windowsOf(st)) {
          for (let j = 1; j < n; j++) { const m = s0 + ((s1 - s0) * j) / n; bar(m - 0.025, m + 0.025, y0 + 0.07, y1 - 0.07); }
        }
      }
    }
  }
  bx.flush(b);
}
