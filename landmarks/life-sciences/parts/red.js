// C's faces: red brick with punched windows in white frames, a pale coping on the parapet (panorama 86: its west
// face on the entrance court; panorama 66: its south face). Its other faces, which nothing shows, follow the same
// rule. The walls it shares with A and B are not drawn.
import { Boxes } from "../../kit/plan.js";
import { BRICK, C, C_BAY, C_FLOORS, C_ROOF, C_TOP, FOOT, PORTAL, WIN, wall } from "./common.js";

/** The brick's back (the parapet's, so that the roof's edge stands inside it). */
const BACK = BRICK + 0.3;
/** A window from its floor + SILL to its floor + HEAD. */
const SILL = 1.0, HEAD = 3.15;

/**
 * The brick of one wall from s0 to s1 along it: one window a bay in each storey, centred in its bay. `gap`: [u, v]
 * along the wall where no brick is drawn at and over `from` (the portal). A storey listed in `blind` has no
 * windows (the low storey behind the grand stair is drawn with windows: nothing shows it).
 */
function brickWall(x, w, { s0 = 0, s1 = w.l, gap = null, from = 0 }) {
  // the windows keep M from the wall's ends, clear of the next wall's brick at a corner
  const M = 0.8, n = Math.max(1, Math.round((s1 - s0 - 2 * M) / C_BAY)), bay = (s1 - s0 - 2 * M) / n, a = s0 + M;
  const cut = (u, v, y0, y1) => {
    // a box of brick from u to v along the wall, from y0 to y1, less the gap
    const parts = gap && y1 > from ? [[u, Math.min(v, gap[0])], [Math.max(u, gap[1]), v]] : [[u, v]];
    for (const [p, q] of parts) if (q - p > 0.01) x.add("brick", w.p, w, p, q, -BACK, 0, y0, y1);
    if (gap && y1 > from && y0 < from) {
      const p = Math.max(u, gap[0]), q = Math.min(v, gap[1]);
      if (q - p > 0.01) x.add("brick", w.p, w, p, q, -BACK, 0, y0, from);
    }
  };
  const inGap = (p, q, y) => gap && q > gap[0] && p < gap[1] && y > from - 0.5;
  // under the first row, between the rows, over the last
  let y = FOOT;
  for (const f of C_FLOORS) {
    cut(s0, s1, y, f + SILL);
    y = f + HEAD;
  }
  cut(s0, s1, y, C_TOP);
  // the coping
  x.add("grey", w.p, w, s0 - 0.06, s1 + 0.06, -(BACK + 0.1), 0.06, C_TOP - 0.05, C_TOP + 0.14);
  for (const f of C_FLOORS) {
    const lo = f + SILL, hi = f + HEAD;
    // the piers between the windows
    for (let j = 0; j <= n; j++) {
      const c = a + j * bay;
      const u = j === 0 ? s0 : c - (bay - WIN) / 2, v = j === n ? s1 : c + (bay - WIN) / 2;
      cut(u, v, lo - 0.02, hi + 0.02);
    }
    for (let j = 0; j < n; j++) {
      const c = a + (j + 0.5) * bay, p = c - WIN / 2, q = c + WIN / 2;
      if (inGap(p, q, lo)) continue;
      x.add("glass", w.p, w, p - 0.03, q + 0.03, -(BRICK + 0.02), -(BRICK - 0.06), lo - 0.03, hi + 0.03);
      // the white frame in the opening, its mullion and transom
      const fr = (a, b, y0, y1) => x.add("paint", w.p, w, a, b, -(BRICK - 0.03), -0.12, y0, y1);
      fr(p - 0.01, p + 0.08, lo, hi); fr(q - 0.08, q + 0.01, lo, hi);
      fr(p + 0.07, q - 0.07, lo - 0.01, lo + 0.08); fr(p + 0.07, q - 0.07, hi - 0.08, hi + 0.01);
      fr(c - 0.04, c + 0.04, lo + 0.07, hi - 0.07);
      const t = lo + 0.72 * (hi - lo);
      fr(p + 0.07, q - 0.07, t - 0.04, t + 0.04);
      // a pale sill proud of the brick
      x.add("grey", w.p, w, p - 0.1, q + 0.1, -0.2, 0.07, lo - 0.14, lo - 0.02);
    }
  }
}

export function red(b) {
  const x = new Boxes();
  const c = C.outer;
  // C0-C1 (east), C1-C2, C2-C3, C3-C4 (north end), C6-C7 (west, the entrance court), C9-C0 (south); the others
  // are shared with A and B
  for (const k of [0, 1, 2, 3, 6, 9]) {
    const w = wall(c[k], c[(k + 1) % c.length]);
    if (k === 6) brickWall(x, w, { gap: [PORTAL.s - PORTAL.w / 2, PORTAL.s + PORTAL.w / 2], from: C_FLOORS[1] - 0.3 });
    else brickWall(x, w, {});
  }
  x.flush(b);
}
