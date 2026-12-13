// The walls: yellow render round the L of the plan from FOOT to each wall's top, cut round the openings, with
// the dark grey plinth a little proud of them (111, 112). The plinth stops at the porch, which stands on its
// own platform.
import { Boxes } from "../../kit/plan.js";
import { DEPTH, FOOT, FRIEZE, OPENINGS, PLINTH, PORCH, SB, SKIN, TOPS, WALLS } from "./common.js";

const WALL = "claddingYellow", BASE = "screenGrey";

/** A wall cut into bands at the openings' sills and heads; in each band, the piers between the openings that
 * cross it: [{ a, b, y0, y1 }]. (Bands, not upright strips: the seams then run along the sills and heads.) */
function pieces(l, openings, y0, y1) {
  const levels = [...new Set([y0, y1, ...openings.flatMap((o) => [o.y0, o.y1])])].filter((y) => y >= y0 && y <= y1).sort((p, q) => p - q);
  const out = [];
  for (let k = 0; k + 1 < levels.length; k++) {
    const [ya, yb] = [levels[k], levels[k + 1]], m = (ya + yb) / 2;
    let a = 0;
    for (const o of openings.filter((o) => o.y0 < m && o.y1 > m).sort((p, q) => p.s - q.s)) {
      out.push({ a, b: o.s - o.w / 2, y0: ya, y1: yb });
      a = o.s + o.w / 2;
    }
    out.push({ a, b: l, y0: ya, y1: yb });
  }
  return out;
}

export function walls(b) {
  const bx = new Boxes();
  WALLS.forEach((w, i) => {
    const add = (m, s0, s1, d0, d1, y0, y1) => { if (s1 > s0 && y1 > y0) bx.add(m, w.p, w, s0, s1, d0, d1, y0, y1); };
    const top = TOPS[i];
    for (const p of pieces(w.l, OPENINGS[i], FOOT, top)) add(WALL, p.a, p.b, -SKIN, 0, p.y0, p.y1);
    // the plinth, round every corner; on the east side it stops at the porch's platform
    const runs = i === 3 ? [[-0.07, -PORCH.w1 - SB + 0.05], [-PORCH.w0 - SB - 0.05, w.l + 0.07]] : [[-0.07, w.l + 0.07]];
    for (const [s0, s1] of runs) add(BASE, s0, s1, -0.05, 0.07, FOOT - 0.05, PLINTH);
  });

  // the front block's east wall over the wing's roof, up under its cornice (hidden but for its top)
  const e = WALLS[1];
  bx.add(WALL, e.p, e, SB, DEPTH, -SKIN, 0, 7.0, FRIEZE[1]);
  // a band at the frieze's height on the front block's sides, a little proud of the wall (111)
  for (const i of [1, 6]) {
    const w = WALLS[i];
    const [s0, s1] = i === 1 ? [0, DEPTH] : [0, w.l];
    bx.add(WALL, w.p, w, s0, s1, -0.05, 0.05, FRIEZE[0], FRIEZE[1]);
  }
  bx.flush(b);
}
