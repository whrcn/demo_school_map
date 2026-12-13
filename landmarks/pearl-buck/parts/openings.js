// The windows, doors and vents (5, 6, 7, 131), set back in the wall: casements in dark red frames with a
// transom and upright bars (three lights in the wide ones); closed shutters of dark red louvres; the dark red
// doors, the entrance's with glazed panes in its upper part and glazed side lights (131); louvred dark red vents
// in the stone base, and the basement's plain door.
import { Boxes } from "../../kit/plan.js";
import { REVEAL, WALLS, plateOn } from "./common.js";

const RED = "paintRed", GLASS = "glass", DARK = "void";
/** Depths (out of the wall's face, negative: into it): the frame's plate, the glass, the bars before it. */
const F0 = -REVEAL - 0.05, F1 = -REVEAL, G0 = -REVEAL - 0.07, G1 = -REVEAL + 0.02, B0 = -REVEAL + 0.005, B1 = -REVEAL + 0.045;
/** The base stands 0.06 m proud of the brick: its openings' backs are measured from there. */
const BASE = 0.06;

const rect = (s0, s1, y0, y1) => [[s0, y0], [s1, y0], [s1, y1], [s0, y1]];

export function openings(b) {
  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    for (const o of f.open) {
      const s0 = o.s - o.w / 2, s1 = o.s + o.w / 2, h = o.y1 - o.y0;
      if (o.kind === "vent") {
        // a dark back and louvres before it, a frame round them
        add(DARK, s0 - 0.03, s1 + 0.03, BASE - 0.2, BASE - 0.16, o.y0 - 0.03, o.y1 + 0.03);
        for (let y = o.y0 + 0.07; y < o.y1 - 0.04; y += 0.08) add(RED, s0 - 0.02, s1 + 0.02, BASE - 0.15, BASE - 0.1, y - 0.02, y + 0.02);
        for (const [a, c] of [[s0 - 0.02, s0 + 0.05], [s1 - 0.05, s1 + 0.02]]) add(RED, a, c, BASE - 0.16, BASE - 0.09, o.y0 - 0.02, o.y1 + 0.02);
        for (const [a, c] of [[o.y0 - 0.02, o.y0 + 0.05], [o.y1 - 0.05, o.y1 + 0.02]]) add(RED, s0 - 0.02, s1 + 0.02, BASE - 0.16, BASE - 0.09, a, c);
        continue;
      }
      if (o.kind === "bdoor") {
        plateOn(b, RED, f, rect(s0 - 0.03, s1 + 0.03, o.y0 - 0.03, o.y1 + 0.03), BASE - 0.22, BASE - 0.16);
        continue;
      }
      if (o.kind === "door") {
        const main = o.w > 1.5;
        plateOn(b, RED, f, rect(s0 - 0.03, s1 + 0.03, o.y0 - 0.03, o.y1 + 0.03), F0 - 0.03, F1);
        if (main) {
          // the middle leaf with nine panes in its upper part, and a glazed side light each side (131)
          const side = 0.42, m0 = s0 + side, m1 = s1 - side, top = o.y0 + h * 0.62;
          for (const [a, c] of [[s0 + 0.06, m0 - 0.05], [m1 + 0.05, s1 - 0.06]]) {
            add(GLASS, a, c, F1 - 0.02, F1 + 0.01, o.y0 + h * 0.33, o.y1 - 0.08);
            for (let y = o.y0 + h * 0.33 + 0.2; y < o.y1 - 0.1; y += 0.2) add(RED, a - 0.01, c + 0.01, F1 + 0.01, F1 + 0.035, y - 0.015, y + 0.015);
          }
          add(GLASS, m0 + 0.1, m1 - 0.1, F1 - 0.02, F1 + 0.01, top, o.y1 - 0.12);
          for (const t of [1 / 3, 2 / 3]) { const s = m0 + 0.1 + (m1 - m0 - 0.2) * t; add(RED, s - 0.015, s + 0.015, F1 + 0.01, F1 + 0.035, top, o.y1 - 0.12); }
          for (const t of [1 / 3, 2 / 3]) { const y = top + (o.y1 - 0.12 - top) * t; add(RED, m0 + 0.09, m1 - 0.09, F1 + 0.01, F1 + 0.035, y - 0.015, y + 0.015); }
          // the leaf's raised panels and the posts between leaf and side lights
          for (const [a, c] of [[m0 + 0.1, (m0 + m1) / 2 - 0.05], [(m0 + m1) / 2 + 0.05, m1 - 0.1]]) add(RED, a, c, F1, F1 + 0.03, o.y0 + 0.15, top - 0.15);
          for (const s of [m0, m1]) add(RED, s - 0.04, s + 0.04, F1, F1 + 0.04, o.y0, o.y1 - 0.02);
        } else {
          // a door of two leaves, glazed in its upper part
          add(GLASS, s0 + 0.12, s1 - 0.12, F1 - 0.02, F1 + 0.01, o.y0 + h * 0.5, o.y1 - 0.12);
          add(RED, o.s - 0.03, o.s + 0.03, F1, F1 + 0.04, o.y0, o.y1 - 0.02);
          add(RED, s0 + 0.1, s1 - 0.1, F1, F1 + 0.04, o.y0 + h * 0.5 - 0.04, o.y0 + h * 0.5);
        }
        continue;
      }
      // windows and shutters: the frame behind
      plateOn(b, RED, f, rect(s0 - 0.03, s1 + 0.03, o.y0 - 0.03, o.y1 + 0.03), F0, F1);
      if (o.kind === "shutter") {
        // two leaves of louvres, each in its stiles and rails
        for (const [a, c] of [[s0 + 0.04, o.s - 0.01], [o.s + 0.01, s1 - 0.04]]) {
          for (const s of [a, c - 0.06]) add(RED, s, s + 0.06, F1, F1 + 0.05, o.y0 + 0.04, o.y1 - 0.04);
          for (const y of [o.y0 + 0.04, o.y0 + h * 0.5 - 0.03, o.y1 - 0.1]) add(RED, a, c, F1, F1 + 0.05, y, y + 0.06);
          for (let y = o.y0 + 0.14; y < o.y1 - 0.12; y += 0.085) {
            if (Math.abs(y - (o.y0 + h * 0.5)) < 0.06) continue;
            add(RED, a + 0.05, c - 0.05, F1 + 0.005, F1 + 0.03, y - 0.025, y + 0.025);
          }
        }
        continue;
      }
      // casements: the glass, the upright bars (three lights in a wide one), the transom and the panes over it
      plateOn(b, GLASS, f, rect(s0 + 0.06, s1 - 0.06, o.y0 + 0.06, o.y1 - 0.06), G0, G1);
      const lights = o.w > 1.2 ? 3 : 2, tr = o.y0 + h * 0.74;
      for (let k = 1; k < lights; k++) { const s = s0 + (o.w * k) / lights; add(RED, s - 0.035, s + 0.035, B0, B1, o.y0 + 0.05, o.y1 - 0.05); }
      add(RED, s0 + 0.02, s1 - 0.02, B0, B1, tr - 0.04, tr + 0.04);
      for (const t of [1 / 3, 2 / 3]) { const y = o.y0 + 0.06 + (tr - o.y0 - 0.06) * t; add(RED, s0 + 0.04, s1 - 0.04, B0, B1 - 0.02, y - 0.015, y + 0.015); }
      for (let k = 0; k < lights * 2; k++) {
        if (k % 2 === 0) continue;
        const s = s0 + (o.w * k) / (lights * 2);
        add(RED, s - 0.015, s + 0.015, B0, B1 - 0.02, o.y0 + 0.07, o.y1 - 0.07);
      }
    }
  }
  bx.flush(b);
}
