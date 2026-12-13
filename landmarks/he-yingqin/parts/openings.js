// The windows and doors (1, 29, 157, 22): glass set back in the wall in dark green frames with a middle bar
// and cross bars; grey sills under the upper windows; dark green doors; and the dark lattices of the low
// wing's row of small openings. The arcade's arches are open (arcade.js).
import { Boxes } from "../../kit/plan.js";
import { FACES, REVEAL, ROUND, isArched, openingShape, plateOn, springOf } from "./common.js";

const FRAME = "screenBlack", GLASS = "glass", SILL = "renderGrey", DOOR = "iron", DARK = "void";
const F0 = -REVEAL - 0.04, F1 = -REVEAL, G0 = -REVEAL - 0.06, G1 = -REVEAL + 0.02, B0 = -REVEAL + 0.005, B1 = -REVEAL + 0.04;

export function openings(b) {
  const bx = new Boxes();
  for (const f of [...FACES, ...ROUND]) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    for (const o of f.open) {
      if (o.kind === "openArched") continue;
      const s0 = o.s - o.w / 2, s1 = o.s + o.w / 2, top = isArched(o) ? springOf(o) : o.y1;
      if (o.kind === "vent") {
        // a dark back, and a lattice of bars about 0.12 m apart before it
        add(DARK, s0 - 0.03, s1 + 0.03, -0.26, -0.22, o.y0 - 0.03, o.y1 + 0.03);
        const n = Math.max(2, Math.round(o.w / 0.12));
        for (let k = 1; k < n; k++) { const s = s0 + (o.w * k) / n; add(FRAME, s - 0.018, s + 0.018, -0.215, -0.17, o.y0 - 0.02, o.y1 + 0.02); }
        for (const t of [0.33, 0.67]) { const y = o.y0 + (o.y1 - o.y0) * t; add(FRAME, s0 - 0.02, s1 + 0.02, -0.215, -0.17, y - 0.018, y + 0.018); }
        continue;
      }
      if (o.kind === "door") {
        // the leaves, dark green, with the line between them and a bar at the spring
        plateOn(b, DOOR, f, openingShape(o, 0.03), F0 - 0.02, F1);
        add(FRAME, o.s - 0.025, o.s + 0.025, B0, B1, o.y0 - 0.02, top);
        if (isArched(o)) add(FRAME, s0 - 0.02, s1 + 0.02, B0, B1, top - 0.03, top + 0.03);
        continue;
      }
      // the frame behind, the glass inset from it, the bars before the glass
      plateOn(b, FRAME, f, openingShape(o, 0.03), F0, F1);
      plateOn(b, GLASS, f, openingShape(o, -0.07), G0, G1);
      if (o.kind !== "band") add(FRAME, o.s - 0.025, o.s + 0.025, B0, B1, o.y0 + 0.05, isArched(o) ? o.y1 - 0.05 : o.y1 - 0.05);
      // cross bars: at the spring of a round head, a fifth down a square head, and between them in a French window
      const bars = o.kind === "french" ? [0.3, 0.55, 0.78, 1] : o.kind === "slit" ? [0.5] : [0.75, 1];
      for (const t of bars) {
        const y = o.y0 + (top - o.y0) * t;
        if (t === 1 && !isArched(o)) continue;
        add(FRAME, s0 - 0.01, s1 + 0.01, B0, B1, y - 0.025, y + 0.025);
      }
      if (o.kind === "band") { const y = o.y0 + (o.y1 - o.y0) * 0.75; add(FRAME, s0 - 0.01, s1 + 0.01, B0, B1, y - 0.025, y + 0.025); }
      if (o.kind === "window" || o.kind === "arched") add(SILL, s0 - 0.08, s1 + 0.08, -0.06, 0.06, o.y0 - 0.1, o.y0 + 0.02);
    }
  }
  bx.flush(b);
}
