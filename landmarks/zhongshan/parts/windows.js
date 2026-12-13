// The windows and doors: glass set back in the wall, a white frame in the reveal with a middle bar and a
// transom near the head, a yellow sill a little proud, and in front of each window the dark iron grille that
// every window in 111, 112 and 109 has (drawn as plain bars: the scrolls are not drawn). The door onto the
// porch is a dark opening in a white frame.
import { Boxes } from "../../kit/plan.js";
import { OPENINGS, REVEAL, WALLS } from "./common.js";

const FRAME = "paint", GLASS = "glass", SILL = "claddingYellow", GRILLE = "iron", DARK = "void";

export function windows(b) {
  const bx = new Boxes();
  WALLS.forEach((w, i) => {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, w.p, w, s0, s1, d0, d1, y0, y1);
    for (const o of OPENINGS[i]) {
      const s0 = o.s - o.w / 2, s1 = o.s + o.w / 2, { y0, y1 } = o, f = 0.07;
      if (o.kind === "door") {
        add(DARK, s0 - 0.03, s1 + 0.03, -REVEAL - 0.12, -REVEAL - 0.08, y0 - 0.03, y1 + 0.03);
        add(FRAME, s0 - 0.02, s0 + f, -REVEAL - 0.06, -0.06, y0 - 0.02, y1 + 0.02);
        add(FRAME, s1 - f, s1 + 0.02, -REVEAL - 0.06, -0.06, y0 - 0.02, y1 + 0.02);
        add(FRAME, s0 + f, s1 - f, -REVEAL - 0.06, -0.06, y1 - f, y1 + 0.02);
        add(FRAME, o.s - 0.03, o.s + 0.03, -REVEAL - 0.06, -0.1, y0, y1 - f);
        continue;
      }
      add(GLASS, s0 - 0.03, s1 + 0.03, -REVEAL - 0.05, -REVEAL - 0.01, y0 - 0.03, y1 + 0.03);
      // the frame: two sides, head and foot, a middle bar and a transom a fifth down
      add(FRAME, s0 - 0.02, s0 + f, -REVEAL, -0.06, y0 - 0.02, y1 + 0.02);
      add(FRAME, s1 - f, s1 + 0.02, -REVEAL, -0.06, y0 - 0.02, y1 + 0.02);
      add(FRAME, s0 + f, s1 - f, -REVEAL, -0.06, y1 - f, y1 + 0.02);
      if (o.kind === "window") add(FRAME, s0 + f, s1 - f, -REVEAL, -0.06, y0 - 0.02, y0 + f);
      const tr = y1 - (y1 - y0) * 0.22;
      add(FRAME, o.s - 0.03, o.s + 0.03, -REVEAL, -0.1, o.kind === "window" ? y0 + f : y0, tr);
      add(FRAME, s0 + f, s1 - f, -REVEAL, -0.1, tr - 0.03, tr + 0.03);
      if (o.kind !== "window") continue;
      add(SILL, s0 - 0.1, s1 + 0.1, -0.02, 0.08, y0 - 0.1, y0);
      // the grille: upright bars about 0.17 m apart and three cross bars, standing 0.1 m off the wall
      const n = Math.max(3, Math.round(o.w / 0.17));
      for (let k = 1; k < n; k++) {
        const s = s0 + (o.w * k) / n;
        add(GRILLE, s - 0.012, s + 0.012, 0.1, 0.125, y0 + 0.05, y1 - 0.02);
      }
      for (const t of [0.06, 0.5, 0.96]) {
        const y = y0 + (y1 - y0) * t;
        add(GRILLE, s0 - 0.02, s1 + 0.02, 0.095, 0.13, y - 0.015, y + 0.015);
      }
      // the grille's side bars, back into the wall
      for (const s of [s0 - 0.02, s1 + 0.005]) add(GRILLE, s, s + 0.015, -0.02, 0.13, y0 + 0.05, y1 - 0.02);
    }
  });
  bx.flush(b);
}
