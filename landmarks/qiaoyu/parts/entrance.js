// The entrances. The portal on the main front (panorama 55, 外国语学院 in gold on its band, not drawn): pale grey
// stone through the two lower storeys, centred between the towers, two broad piers, a glazed wall in a grid of dark
// frames set back under a deep band, a thin cornice under the second floor's loggias; a landing and a step before it.
// The court entrance (panorama 7, the face A0 to A1): the ground storey glazed between dark grey columns under a thin
// dark canopy.
import { Boxes } from "../../kit/plan.js";
import { FOOT, PORTAL, S4A, T5_SW, W } from "./common.js";

export function entrance(b) {
  const x = new Boxes();
  // ---- the portal ----
  const w = W[4], s4a = S4A, s4b = w.l - T5_SW, pc = (s4a + s4b) / 2;
  const { w: pw, out, pier, glass, top, cornice, landing } = PORTAL;
  const s0 = pc - pw / 2, s1 = pc + pw / 2;
  x.add("claddingPale", w.p, w, s0, s0 + pier, -0.2, out, FOOT + 0.1, top);
  x.add("claddingPale", w.p, w, s1 - pier, s1, -0.2, out, FOOT + 0.1, top);
  // the inner pilasters, a little back from the piers' fronts
  x.add("claddingPale", w.p, w, s0 + pier - 0.02, s0 + pier + 0.5, -0.2, out - 0.35, FOOT + 0.1, glass);
  x.add("claddingPale", w.p, w, s1 - pier - 0.5, s1 - pier + 0.02, -0.2, out - 0.35, FOOT + 0.1, glass);
  x.add("claddingPale", w.p, w, s0 + pier - 0.02, s1 - pier + 0.02, -0.02, out - 0.03, glass, top);
  x.add("claddingPale", w.p, w, s0 - 0.15, s1 + 0.15, -0.05, out + 0.15, top, cornice);
  // the glazed wall and its grid
  const g0 = s0 + pier + 0.5, g1 = s1 - pier - 0.5;
  x.add("glass", w.p, w, g0 - 0.02, g1 + 0.02, 0.28, 0.32, 0.17, glass - 0.02);
  const n = Math.round((g1 - g0) / 1.2);
  for (let k = 1; k < n; k++) { const s = g0 + (k * (g1 - g0)) / n; x.add("iron", w.p, w, s - 0.04, s + 0.04, 0.32, 0.38, 0.17, glass); }
  for (const y of [2.7, 4.3]) x.add("iron", w.p, w, g0, g1, 0.32, 0.38, y - 0.05, y + 0.05);
  // the landing and a step down to the road
  x.add("renderGrey", w.p, w, s0 - 1.5, s1 + 1.5, -0.02, out + landing, FOOT - 0.2, 0.15);
  x.add("renderGrey", w.p, w, s0 - 1.0, s1 + 1.0, out + landing - 0.1, out + landing + 0.4, FOOT - 0.25, 0.0);

  // ---- the court entrance on A0 to A1 ----
  const c = W[0], e0 = 2.4, e1 = c.l - 0.7;
  x.add("glass", c.p, c, e0 - 0.02, e1 + 0.02, -0.62, -0.58, 0.02, 3.97);
  const m = Math.round((e1 - e0) / 3.6);
  for (let k = 0; k <= m; k++) {
    const s = e0 + 0.35 + (k * (e1 - e0 - 0.7)) / m;
    x.add("screenGrey", c.p, c, s - 0.3, s + 0.3, -0.57, -0.15, 0.02, 3.99);
  }
  for (let k = 0; k < m; k++) {
    const s = e0 + 0.3 + ((k + 0.5) * (e1 - e0 - 0.6)) / m;
    x.add("iron", c.p, c, s - 0.04, s + 0.04, -0.56, -0.5, 0.02, 3.95);
  }
  x.add("iron", c.p, c, e0, e1, -0.56, -0.5, 2.65, 2.72);
  x.add("screenGrey", c.p, c, e0 - 0.2, e1 + 0.2, -0.3, 0.7, 4.02, 4.18);
  x.flush(b);
}
