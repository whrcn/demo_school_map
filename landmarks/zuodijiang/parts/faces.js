// The red-brown brick walls: a plinth, the brick between the window bands, the parapet; and in each band the
// pale window panels behind a screen of thin horizontal red louvres (panoramas 11 and 88). The same rule on every
// face; the south face's ground storey is the undercroft's (body.js).
import { Boxes } from "../../kit/plan.js";
import { hash } from "../../kit/gothic.js";
import { BANDS, CORE, FOOT, TOP, WALL } from "./common.js";

/** The brick stands from the outline (d = 0) back to BACK, inside the window wall. */
const BACK = -0.6;
/** The louvres: BARS thin bars across each band, just behind the brick's face, held by posts every bay. */
const BARS = 9, BAR = 0.045, LOUVRE = [-0.13, -0.05];
/** The window module: bays about 3.6 m wide, each with a pale grey panel (the white frames and blinds seen through
 * the louvres) PANEL of its width, the rest dark glass. */
const BAY = 3.6, PANEL = 0.84;

export function faces(b) {
  const x = new Boxes();
  for (const [wi, [name, w]] of Object.entries(WALL).entries()) {
    const south = name === "south";
    // the brick: the plinth, between the bands, the parapet (the south face's ground storey is the undercroft's)
    const brick = [];
    if (!south) brick.push([FOOT, BANDS[0][0]]);
    for (let k = south ? 1 : 0; k < BANDS.length; k++) {
      const top = k + 1 < BANDS.length ? BANDS[k + 1][0] : TOP;
      brick.push([BANDS[k][1], top]);
    }
    for (const [y0, y1] of brick) x.add("renderRed", w.p, w, 0, w.l, BACK, 0, y0, y1);
    // the bands
    const n = Math.max(1, Math.round(w.l / BAY)), bay = w.l / n;
    for (let k = south ? 1 : 0; k < BANDS.length; k++) {
      const [a, c] = BANDS[k];
      for (let j = 0; j < BARS; j++) {
        const y = a + ((j + 0.5) * (c - a)) / BARS;
        x.add("frameRed", w.p, w, 0, w.l, LOUVRE[0], LOUVRE[1], y - BAR / 2, y + BAR / 2);
      }
      // a post at the band's far end too, so that a corner is closed
      x.add("frameRed", w.p, w, w.l - 0.1, w.l, LOUVRE[0] - 0.02, LOUVRE[1], a, c);
      for (let i = 0; i < n; i++) {
        // posts at each bay's edge, from the brick under the band to the brick over it (touching, so that a corner
        // post's end does not lie over the next wall's brick)
        x.add("frameRed", w.p, w, Math.max(0, i * bay - 0.05), i * bay + (i ? 0.05 : 0.1), LOUVRE[0] - 0.02, LOUVRE[1], a, c);
        // a pale panel in each bay; now and then one is left dark (a window open, or no blind), by rule
        if (hash(wi, k, i) < 0.22) continue;
        const m = (bay * (1 - PANEL)) / 2;
        x.add("screenSilver", w.p, w, i * bay + m, (i + 1) * bay - m, -(CORE + 0.05), -(CORE - 0.05), a + 0.08, c - 0.08);
      }
    }
  }
  x.flush(b);
}
