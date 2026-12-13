// The main entrance, before the front's middle (panorama 84; 歷史學院 in gold on its board, not drawn): a gate of the
// old kind on a pale stone platform four steps over the forecourt. Pale granite piers, tapering a little, stand in
// three pairs; dark red posts on them carry a beam, the board and a row of brackets of dark brown timber (drawn in the
// kit's near-black screenBlack, the nearest it has) under a lower roof of grey tiles; behind and over it an upper tier
// of the same dark timber (a second board, not drawn) under an upper roof, hipped, against the wall. Behind the posts
// the glazed wall of the ground storey (walls.js).
import { Boxes, pitchedRoof } from "../../kit/plan.js";
import { FOOT, FRONT, GROUND, SC, WALLS, at } from "./common.js";

/** The gate's sizes along the front (u, from its middle) and out of it (d), read from panorama 84's cuts at bearings
 * 335 (50 degrees wide) and 300: the front piers' outer faces 6.0 m from the middle, 16 m from the camera; the posts'
 * beam 4.9 to 5.4 m up, the board over it to 6.3, the lower roof's eave 7.0 m, the upper tier's eave 9.3 m and 7.4 m from
 * the middle (the cut at 335, 99 degrees wide), its ridge about 12 m (27 degrees up from about 20 m). The depths are estimated: the gate's shadow and the
 * steps in the cut at bearing 300 put its front about 5.5 m before the wall. */
export const GATE = {
  platform: [8.6, -0.75, 5.6], steps: 3, tread: 0.4, rise: GROUND / 4, stepHalf: 6.6,
  piers: [[5.0, 5.95, 3.75, 4.65], [4.15, 4.85, 2.4, 3.2], [3.15, 3.8, 0.7, 1.45]], pierTop: 3.9,
  post: 0.42, beam: [4.85, 5.35], board: [3.0, 5.35, 6.3], brackets: [6.3, 6.95],
  lower: { half: 7.9, back: 6.4, front: 5.7, d: 2.3, eave: 6.95, top: 8.0 },
  tier: { half: 5.6, d: [-0.05, 2.5], y: [7.9, 9.35] },
  upper: { half: 7.4, d: [-2.6, 3.2], eave: 9.3, rise: 2.4 },
};

export function entrance(b) {
  const x = new Boxes(), F = WALLS[FRONT], G = GATE;
  const add = (m, u0, u1, d0, d1, y0, y1) => x.add(m, F.p, F, SC + u0, SC + u1, d0, d1, y0, y1);
  const P = (u, d, y) => { const q = at(F, SC + u, d); return [q[0], y, q[1]]; };
  // the platform, and three steps down to the forecourt between low stone cheeks
  const [ph, pb, pf] = G.platform;
  add("claddingPale", -ph, ph, pb, pf, FOOT + 0.05, GROUND);
  for (let k = 1; k <= G.steps; k++) add("claddingPale", -G.stepHalf, G.stepHalf, pf - 0.02 + (k - 1) * G.tread, pf + k * G.tread, FOOT + 0.07, GROUND - k * G.rise);
  const dEnd = pf + G.steps * G.tread;
  for (const sgn of [-1, 1]) {
    const [u0, u1] = sgn < 0 ? [-G.stepHalf - 0.8, -G.stepHalf] : [G.stepHalf, G.stepHalf + 0.8];
    add("claddingPale", u0 - 0.02, u1 + 0.02, pf - 0.1, dEnd, FOOT + 0.09, GROUND + 0.45);
  }
  // the piers, each in two drums, the upper a little narrower; a dark timber post on each, to the brackets
  for (const [a, c, d0, d1] of G.piers) {
    for (const sgn of [-1, 1]) {
      const [u0, u1] = sgn < 0 ? [-c, -a] : [a, c];
      add("claddingPale", u0, u1, d0, d1, GROUND - 0.03, 2.4);
      add("claddingPale", u0 + 0.06, u1 - 0.06, d0 + 0.06, d1 - 0.06, 2.38, G.pierTop);
      const um = (u0 + u1) / 2, dm = (d0 + d1) / 2, h = G.post / 2;
      add("paintRed", um - h, um + h, dm - h, dm + h, G.pierTop - 0.03, G.brackets[1] - 0.06);
    }
  }
  // the beam on the front posts, a beam on the back ones, the board, the brackets' row under the lower roof
  const fp = G.piers[0], dF = (fp[2] + fp[3]) / 2;
  add("screenBlack", -fp[1] - 0.3, fp[1] + 0.3, dF - 0.28, dF + 0.28, G.beam[0], G.beam[1]);
  add("screenBlack", -G.board[0], G.board[0], dF + 0.25, dF + 0.42, G.board[1] - 0.02, G.board[2]);
  add("screenBlack", -fp[1] - 0.5, fp[1] + 0.5, G.lower.d + 0.1, dF + 0.5, G.brackets[0], G.brackets[1] - 0.03);
  const bp = G.piers[2], dB = (bp[2] + bp[3]) / 2;
  add("screenBlack", -bp[1] - 0.2, bp[1] + 0.2, dB - 0.22, dB + 0.22, G.beam[0] + 0.1, G.beam[1] + 0.1);
  // the lower roof: a pent of grey tiles round the front and the ends, hipped, over a timber soffit
  const L = G.lower;
  add("screenBlack", -L.half, L.half, L.d - 0.1, L.front, L.eave - 0.15, L.eave);
  const fl = P(-L.half, L.front, L.eave), fr = P(L.half, L.front, L.eave);
  const bl = P(-L.back, L.d, L.top), br = P(L.back, L.d, L.top);
  const el = P(-L.half, L.d, L.eave), er = P(L.half, L.d, L.eave);
  x.quad("roofDark", fl, fr, br, bl);
  x.tri("roofDark", el, fl, bl);
  x.tri("roofDark", fr, er, br);
  // the upper tier: a frieze of dark timber against the wall, the upper roof over it
  const T = G.tier, U = G.upper;
  add("screenBlack", -T.half, T.half, T.d[0], T.d[1], T.y[0], T.y[1]);
  add("screenBlack", -U.half, U.half, T.d[1] - 0.1, U.d[1], U.eave - 0.15, U.eave);
  pitchedRoof(x, "roofDark", [P(-U.half, U.d[1], 0), P(U.half, U.d[1], 0), P(U.half, U.d[0], 0), P(-U.half, U.d[0], 0)].map((q) => [q[0], q[2]]), U.eave, U.rise, { hip: 1 });
  x.flush(b);
}
