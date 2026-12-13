// The walls of the main block and the two wings (191): grey brick from the base to the parapet, cut by the
// columns of windows; the pale grey base, standing a little proud, from the ground to the ground floor, cut by
// the basement's low windows, with a pale band on top; the pale band over the top row; the pale coping on the
// parapet. The north side's entrance bay is drawn by bay.js, and these walls stop at its piers.
import { Boxes } from "../../kit/plan.js";
import { BAND, BASE_W, BASEWIN, FLOOR, FOOT, PLINTH, ROWS, SKIN, TOP, WALLS, WIN_W, pieces, reach, runs } from "./common.js";

const BRICK = "brickGreyWarm", BASE = "renderGrey", PALE = "claddingPale";
/** How far the base, its band, the band over the top row and the coping stand out of the brick. */
const BASE_OUT = 0.06, CAP_OUT = 0.1, BAND_OUT = 0.05, COPE_OUT = 0.07;

export function walls(b) {
  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    const strips = f.cols.map((s) => ({ s0: s - WIN_W / 2, s1: s + WIN_W / 2, y0: ROWS[0][0], y1: ROWS[2][1] }));
    const vents = f.cols.map((s) => ({ s0: s - BASE_W / 2, s1: s + BASE_W / 2, y0: BASEWIN[0], y1: BASEWIN[1] }));
    const rs = runs(f);
    for (const [ri, [a, c]] of rs.entries()) {
      // at a gap (the bay), the bands run 0.05 m into its pier; at the wall's ends they turn the corner, or
      // at an inner corner run 0.05 m into the other wall
      const first = ri === 0, last = ri === rs.length - 1;
      const ends = (e, inner = -0.05, g = 0.05) => {
        const [r0, r1] = reach(f, e, inner);
        return [first ? r0 : a - g, last ? r1 : c + g];
      };
      // the brick, from inside the base's band to inside the coping
      for (const p of pieces(a, c, strips, PLINTH + 0.05, TOP - 0.2)) add(BRICK, p.a, p.b, -SKIN, 0, p.y0, p.y1);
      // the base, round the outer corners
      const [b0, b1] = ends(BASE_OUT, -BASE_OUT, 0.03);
      for (const p of pieces(a, c, vents, FOOT, PLINTH)) {
        const s0 = p.a === a ? b0 : p.a, s1 = p.b === c ? b1 : p.b;
        if (s1 > s0) add(BASE, s0, s1, -SKIN - 0.02, BASE_OUT, p.y0, p.y1);
      }
      // the base's pale band, the band over the top row, the coping
      const [c0, c1] = ends(CAP_OUT);
      add(PALE, c0, c1, -0.12, CAP_OUT, PLINTH - 0.02, FLOOR + 0.05);
      const [d0, d1] = ends(BAND_OUT);
      add(PALE, d0, d1, -0.1, BAND_OUT, BAND[0], BAND[1]);
      const [e0, e1] = ends(COPE_OUT);
      add(PALE, e0, e1, -SKIN - 0.05, COPE_OUT, TOP - 0.25, TOP);
    }
  }
  bx.flush(b);
}
