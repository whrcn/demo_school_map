// The entrance porch on the east side (192): a grey floor raised three steps, running past the porch each
// way; four square columns two storeys high, with beams between them under a thick slab at the third floor
// that reaches back to the wall, and a small block under the slab's edge over each column; behind the middle
// opening the glazed entrance, recessed into the building, two glass screens of doors either side of a pier
// under a grey soffit. Drawn along the east side: s from its south corner, d out of the wall.
import { Boxes } from "../../kit/plan.js";
import {
  BEAM, BEAM_D, COL_D, COL_W, COLS, EAST, ENT_D, ENT_HALF, ENT_S, ENT_TOP, FLOOR0, FOOT, PIER, PLAT_HALF, PLAT_OUT,
  RISE, SLAB, SLAB_HALF, SLAB_OUT, TREAD, WALLS,
} from "./common.js";

const WALL = "renderGrey", BASE = "grey", GLASS = "glass", FRAME = "screenSilver";

export function porch(b) {
  const f = WALLS[EAST];
  const bx = new Boxes();
  // s measured from the entrance's middle
  const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, ENT_S + s0, ENT_S + s1, d0, d1, y0, y1);

  // ---- the floor and the steps ---------------------------------------------------------------------------
  add(BASE, -PLAT_HALF, PLAT_HALF, -0.3, PLAT_OUT, FOOT, FLOOR0);
  for (let k = 1; k <= 3; k++) {
    const top = FLOOR0 - k * RISE;
    if (top <= FOOT) break;
    add(BASE, -PLAT_HALF - 0.01 * k, PLAT_HALF + 0.01 * k, PLAT_OUT + (k - 1) * TREAD - 0.01, PLAT_OUT + k * TREAD, FOOT - 0.01 * k, top);
  }

  // ---- the columns, the beams, the slab ------------------------------------------------------------------
  for (const s of COLS) add(WALL, s - COL_W / 2, s + COL_W / 2, COL_D[0], COL_D[1], FLOOR0 - 0.05, SLAB[0] + 0.05);
  for (let j = 0; j + 1 < COLS.length; j++) add(WALL, COLS[j] + COL_W / 2 - 0.05, COLS[j + 1] - COL_W / 2 + 0.05, BEAM_D[0], BEAM_D[1], BEAM[0], BEAM[1]);
  // the beams back from the end columns to the wall, under the slab's ends
  for (const s of [COLS[0], COLS[COLS.length - 1]]) add(WALL, s - 0.25, s + 0.25, -0.1, COL_D[0] + 0.05, BEAM[0] + 0.3, BEAM[1]);
  add(WALL, -SLAB_HALF, SLAB_HALF, -0.3, SLAB_OUT, SLAB[0], SLAB[1]);
  for (const s of COLS) add(WALL, s - 0.2, s + 0.2, COL_D[1] + 0.02, SLAB_OUT - 0.04, SLAB[0] - 0.45, SLAB[0] + 0.03);

  // ---- the glazed entrance, recessed between the middle columns' piers ------------------------------------
  // its side walls (the piers carried back), its soffit, its floor
  for (const sg of [-1, 1]) {
    const e = sg * ENT_HALF, o = sg * (ENT_HALF + PIER);
    add(WALL, Math.min(e, o), Math.max(e, o), ENT_D - 0.3, -0.45, FLOOR0 - 0.1, ENT_TOP + 0.3);
  }
  add(WALL, -ENT_HALF - 0.02, ENT_HALF + 0.02, ENT_D - 0.3, -0.45, ENT_TOP - 0.01, ENT_TOP + 0.3);
  add(BASE, -ENT_HALF - 0.02, ENT_HALF + 0.02, ENT_D - 0.2, -0.25, FOOT + 0.02, FLOOR0);
  // the pier between the two screens
  add(WALL, -0.35, 0.35, ENT_D - 0.3, ENT_D + 0.25, FLOOR0 - 0.05, ENT_TOP + 0.05);
  // the screens: glass, a frame round each, door stiles and a transom over the doors
  add(GLASS, -ENT_HALF - 0.01, ENT_HALF + 0.01, ENT_D - 0.02, ENT_D, FLOOR0 - 0.03, ENT_TOP + 0.02);
  const bar = (a, c, ya, yb) => add(FRAME, a, c, ENT_D + 0.01, ENT_D + 0.07, ya, yb);
  for (const [a, c] of [[-ENT_HALF, -0.35], [0.35, ENT_HALF]]) {
    bar(a - 0.01, c + 0.01, FLOOR0 - 0.01, FLOOR0 + 0.08);
    bar(a - 0.01, c + 0.01, ENT_TOP - 0.08, ENT_TOP + 0.01);
    bar(a + 0.05, c - 0.05, FLOOR0 + 2.55, FLOOR0 + 2.62);
    for (const t of [0, 1 / 3, 2 / 3, 1]) { const m = a + (c - a) * t; bar(m - 0.04, m + 0.04, FLOOR0 + 0.07, ENT_TOP - 0.07); }
  }
  bx.flush(b);
}
