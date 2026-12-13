// The top (228): over the cornice the crown, the 26th and 27th storeys: on each face pale piers and wide bays of dark
// glass behind white lattice screens, a diamond in each bay's square middle; the corners open, loggias behind a low
// rail. Over it a pale eaves slab, the blue-green hipped roof rising to a flat top, a band of glass panels across
// its north slope, and the pale plant room on the flat top. The east, south and west faces of the crown and the
// roof's south band follow the north face's rule.
import { Boxes, CORE, CROWN, EAVES, FACES, R, ROOF, box, fbar, fbox, xz } from "./common.js";

const PALE = "claddingPale", GLASS = "glass", WHITE = "paint", ROOFM = "steelBlue", RAIL = "screenGrey";
const LOG = 3.3; // the open corners' size

/** A face of four points [a, y, b], turned so that it faces `out` ([da, dy, db]). */
function face4(x, m, pts, out) {
  let P = pts.map(([a, y, b]) => { const [px, pz] = xz(a, b); return [px, y, pz]; });
  const o = (() => { const [p0] = [xz(0, 0)]; const [q] = [xz(out[0], out[2])]; return [q[0] - p0[0], out[1], q[1] - p0[1]]; })();
  const u = P[1].map((v, i) => v - P[0][i]), w = P[2].map((v, i) => v - P[0][i]);
  const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0) P = P.reverse();
  x.quad(m, ...P);
}

/** The crown on one face: from u = R + LOG to L - R - LOG, its face at d = -R. */
function crownFace(x, f) {
  const L = f.len, u0 = R + LOG, u1 = L - R - LOG, d0 = -R - 0.6, d1 = -R;
  const { y0, y1, screen: [s0, s1], pier } = CROWN;
  fbox(x, f, PALE, u0, u1, d0, d1, y0 - 0.1, s0);
  fbox(x, f, PALE, u0, u1, d0, d1, s1, y1 + 0.05);
  const n = Math.max(1, Math.round((u1 - u0 - pier) / (CROWN.bay + pier)));
  const bay = (u1 - u0 - (n + 1) * pier) / n;
  for (let i = 0; i <= n; i++) {
    const p = u0 + i * (bay + pier);
    fbox(x, f, PALE, p, p + pier, d0, d1, s0 - 0.05, s1 + 0.05);
    if (i === n) break;
    const b0 = p + pier, b1 = b0 + bay, sq = Math.min(bay - 1.6, s1 - s0), c = (b0 + b1) / 2, ym = (s0 + s1) / 2;
    fbox(x, f, GLASS, b0 - 0.04, b1 + 0.04, -R - 0.5, -R - 0.42, s0 - 0.04, s1 + 0.04);
    const bd = [-R - 0.44, -R - 0.28];
    // the frame: posts at the square's sides, a bar across the narrow panels at mid height
    for (const u of [c - sq / 2, c + sq / 2]) fbox(x, f, WHITE, u - 0.08, u + 0.08, ...bd, s0 - 0.02, s1 + 0.02);
    fbox(x, f, WHITE, b0 - 0.02, c - sq / 2, bd[0] + 0.01, bd[1] - 0.01, ym - 0.06, ym + 0.06);
    fbox(x, f, WHITE, c + sq / 2, b1 + 0.02, bd[0] + 0.01, bd[1] - 0.01, ym - 0.06, ym + 0.06);
    // the diamond in the square
    const h = sq / 2, w = 0.12, e0 = bd[0] + 0.02, e1 = bd[1] - 0.02;
    fbar(x, f, WHITE, c - h, ym, c, ym + h, w, e0, e1);
    fbar(x, f, WHITE, c, ym + h, c + h, ym, w, e0, e1);
    fbar(x, f, WHITE, c + h, ym, c, ym - h, w, e0, e1);
    fbar(x, f, WHITE, c, ym - h, c - h, ym, w, e0, e1);
  }
}

export function top(b) {
  const x = new Boxes();
  const { y0, y1 } = CROWN, ca = CORE.a, cb = CORE.b;
  // the crown's solid, a cross: the corners cut out for the loggias
  box(x, PALE, -ca + 0.6, ca - 0.6, -cb + LOG, cb - LOG, y0 - 0.1, y1 + 0.05);
  box(x, PALE, -ca + LOG, ca - LOG, -cb + 0.6, cb - 0.6, y0 - 0.1, y1 + 0.05);
  for (const f of Object.values(FACES)) crownFace(x, f);
  // the loggias' rails along their two open sides
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) {
    const A0 = sa < 0 ? -ca : ca - LOG + 0.02, B0 = sb < 0 ? -cb : cb - LOG + 0.02, yr = y0 + 1.1;
    const rail = (a0, a1, b0, b1) => box(x, RAIL, a0, a1, b0, b1, yr - 0.08, yr);
    const post = (a, bb) => box(x, RAIL, a - 0.04, a + 0.04, bb - 0.04, bb + 0.04, y0 - 0.02, yr - 0.07);
    const bIn = sb < 0 ? -cb + 0.1 : cb - 0.1, aIn = sa < 0 ? -ca + 0.1 : ca - 0.1;
    rail(A0 + 0.02, A0 + LOG - 0.04, bIn - 0.04, bIn + 0.04);
    rail(aIn - 0.04, aIn + 0.04, B0 + 0.02, B0 + LOG - 0.04);
    for (let i = 1; i < 4; i++) {
      post(A0 + (LOG * i) / 4, bIn);
      post(aIn, B0 + (LOG * i) / 4);
    }
  }
  // the eaves slab
  const o = EAVES.over;
  box(x, PALE, -ca - o, ca + o, -cb - o, cb + o, EAVES.y0, EAVES.y1);
  // the hipped roof to its flat top, its slopes even
  const ra = ca + o - 0.2, rb = cb + o - 0.2, ta = ROOF.topA, tb = rb - (ra - ta), ya = ROOF.y0, yb = ROOF.y1;
  face4(x, ROOFM, [[ra, ya, -rb], [-ra, ya, -rb], [-ta, yb, -tb], [ta, yb, -tb]], [0, 1, -1]);
  face4(x, ROOFM, [[-ra, ya, rb], [ra, ya, rb], [ta, yb, tb], [-ta, yb, tb]], [0, 1, 1]);
  face4(x, ROOFM, [[ra, ya, rb], [ra, ya, -rb], [ta, yb, -tb], [ta, yb, tb]], [1, 1, 0]);
  face4(x, ROOFM, [[-ra, ya, -rb], [-ra, ya, rb], [-ta, yb, tb], [-ta, yb, -tb]], [-1, 1, 0]);
  face4(x, ROOFM, [[-ta, yb, -tb], [ta, yb, -tb], [ta, yb, tb], [-ta, yb, tb]], [0, 1, 0]);
  // the bands of glass panels across the north slope, and the south slope's by the same rule, 0.06 m over the slope
  const run = rb - tb, rise = yb - ya, len = Math.hypot(run, rise), lift = 0.06;
  for (const s of [-1, 1]) {
    const at = (a, y) => { const t = (y - ya) / rise; return [a, y + (lift * run) / len, s * (rb - t * run + (lift * rise) / len)]; };
    for (const { half: h, y: [g0, g1] } of ROOF.bands) face4(x, GLASS, [at(-h, g0), at(h, g0), at(h, g1), at(-h, g1)], [0, 1, s]);
  }
  // the plant room on the flat top, a dark band of openings under its parapet
  const P = ROOF.plant;
  box(x, PALE, -P.a, P.a, -P.b, P.b, yb - 0.1, P.y1);
  box(x, GLASS, -P.a - 0.03, P.a + 0.03, -P.b - 0.03, P.b + 0.03, P.y1 - 1.3, P.y1 - 0.6);
  box(x, WHITE, -P.a - 0.08, P.a + 0.08, -P.b - 0.08, P.b + 0.08, P.y1 - 0.02, P.y1 + 0.4);
  x.flush(b);
}
