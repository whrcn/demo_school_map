// The walls' grid (193), the same on every side: pale piers standing on the outline from the ground floor to
// the parapet, in bays of 4.0 m: in each bay and storey a grey panel set deep, a pier, and a pair of white
// louvred windows with a thin pale fin between them, set less deep. Plain piers at each wall's ends. The
// entrance's four bays in the entrance storey are left to entrance.js. Where the west wing's east side faces
// 校史博物馆 (066) the wall is plain from the plinth to the parapet.
import { Boxes } from "../../kit/plan.js";
import {
  BAYW, ENTRY, ENTRY_WALL, FIN, FLOOR, LOUVRE, PANEL, PIER, PLAIN, ROOF, ROWS, SKIN, WALLS,
} from "./common.js";

const PALE = "claddingPale", PANELM = "grey", LOUVREM = "paint";
/** Depths out of the outline (negative: inside): the grey panels' face, the louvres' face, the fins' face. */
const PANEL_D = -0.42, LOUVRE_D = -0.2, FIN_D = -0.06, BACK = -SKIN - 0.03;
/** The piers' foot (inside the plinth) and top (inside the parapet). */
const Y0 = FLOOR - 0.03, Y1 = ROOF + 0.1;

export function walls(b) {
  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    const plain = f.k === PLAIN.wall ? PLAIN : null;
    const skip = (b0) => plain && b0 + BAYW > plain.s0 && b0 - PIER < plain.s1;
    const bs = f.bays;
    if (!bs.length) { add(PALE, 0, f.l, BACK, 0, Y0, Y1); continue; }
    // the piers: the ends, and two in each bay; a skipped bay is filled plain
    add(PALE, 0, bs[0], BACK, 0, Y0, Y1);
    add(PALE, bs[bs.length - 1] + BAYW - PIER, f.l, BACK, 0, Y0, Y1);
    // the plain stretch: one face over the skipped bays, 0.04 m proud of the bands
    const sk = bs.filter(skip);
    if (sk.length) add(PALE, sk[0] - 0.05, sk[sk.length - 1] + BAYW + 0.05, BACK, 0.04, Y0, Y1);
    for (const [i, b0] of bs.entries()) {
      if (skip(b0)) continue;
      add(PALE, b0 + PANEL, b0 + PANEL + PIER, BACK, 0, Y0, Y1);
      if (i < bs.length - 1) add(PALE, b0 + BAYW - PIER, b0 + BAYW, BACK, 0, Y0, Y1);
      const l0 = b0 + PANEL + PIER, l1 = l0 + 2 * LOUVRE + FIN, fm = l0 + LOUVRE;
      for (const [k, [y0, y1]] of ROWS.entries()) {
        if (k === 0 && f.k === ENTRY_WALL && b0 > ENTRY[0] && b0 < ENTRY[1]) continue;
        // the grey panel, deep in its reveal
        add(PANELM, b0 - 0.02, b0 + PANEL + 0.02, BACK + 0.01, PANEL_D, y0 - 0.03, y1 + 0.03);
        // the louvred pair and the fin between
        add(LOUVREM, l0 - 0.02, l1 + 0.02, BACK + 0.01, LOUVRE_D, y0 - 0.03, y1 + 0.03);
        add(PALE, fm, fm + FIN, LOUVRE_D - 0.1, FIN_D, y0 - 0.02, y1 + 0.02);
      }
    }
  }
  bx.flush(b);
}
