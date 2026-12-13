// The court, one storey up on a paved deck (panorama 67, taken on it). The north, west and east wings face it
// with open galleries in white tile: a balustrade band at each floor with a thin rail, the corridor behind, a
// band at the top, square columns at the corners and under the first band. The south wing faces it in the same
// brick as outside, over an open storey on piers at the deck. The deck runs along the south wing and down the
// east side; beside it the court is sunk to the ground, behind a brick parapet under a pale green coping.
import { Boxes, frameOf, inset, prism } from "../../kit/plan.js";
import { BASE_TOP, BRIDGE_N, COURT, DECK, DECK_L, FACES, FLOORS, FOOT, GAL, poly, PORTAL, rect, ROOF, STOREY, TOP, ub } from "./common.js";
import { paleFace } from "./faces.js";
import { BRIDGE, WIN_G } from "./base.js";

/** One wing's gallery on court wall w. `ways`: openings in the back wall at the deck. `ends`: how far its back
 * wall runs on past each end, to meet the next wing's. */
function gallery(boxes, w, { ways = [], ends = [GAL + 0.6, GAL + 0.6], wells = [] }) {
  const P = (...a) => boxes.add("paint", w.p, w, ...a), R = (...a) => boxes.add("screenGrey", w.p, w, ...a);
  const rail = (s0, s1, f) => {
    R(s0, s1, -0.15, -0.1, f + 1.3, f + 1.35);
    const n = Math.max(1, Math.round((s1 - s0) / 1.3));
    for (let i = 0; i <= n; i++) { const c = s0 + 0.03 + ((s1 - s0 - 0.06) * i) / n; R(c - 0.02, c + 0.02, -0.145, -0.105, f + 1.1, f + 1.3); }
  };
  const back = { at: -GAL, ends }, run = [-GAL, w.l + GAL];
  for (const f of FLOORS) {
    P(0, w.l, -0.25, 0, f - 0.55, f + 1.1);
    P(...run, -GAL, -0.2, f - 0.45, f - 0.05);
    rail(0.6, w.l - 0.6, f);
    paleFace(boxes, w, f - 0.5, f + STOREY - 0.5, { ...back, win: [f + 0.9, f + 2.9], pitch: 2.7, width: 1.6 });
  }
  P(0, w.l, -0.25, 0, ROOF - 0.55, TOP - 0.25);
  P(...run, -GAL, -0.2, ROOF - 0.45, ROOF - 0.05);
  // the corner columns, the full height, and the columns under the first band
  for (const [s0, s1] of [[-0.03, 0.55], [w.l - 0.55, w.l + 0.03]]) P(s0, s1, -0.55, 0.05, DECK - 0.5, ROOF - 0.3);
  const n = Math.round(w.l / 8.4);
  for (let i = 1; i < n; i++) P((w.l * i) / n - 0.3, (w.l * i) / n + 0.3, -0.6, -0.02, DECK - 0.02, FLOORS[0] - 0.5);
  // the deck's storey: the corridor's floor, its back wall with windows and doors
  P(...run, -GAL, -0.02, DECK - 0.45, DECK - 0.02);
  paleFace(boxes, w, DECK - 0.5, FLOORS[0] - 0.5, { ...back, win: [DECK + 0.9, DECK + 3.3], pitch: 4.2, width: 2.4, open: ways });
  // over the sunk court, the deck storey's corridor has a balustrade like the floors above
  for (const [s0, s1] of wells) {
    P(s0, s1, -0.25, 0.03, DECK - 0.55, DECK + 1.1);
    rail(s0 + 0.3, s1 - 0.3, DECK);
  }
}

/** The galleries of the north, west and east wings, and the south wing's open storey at the deck. */
export function galleries(b) {
  const boxes = new Boxes(), { courtN: N, courtW: Wc, courtE: E, courtS: S } = FACES, e = COURT.u1;
  // the north wing: the bridge's way comes out on its gallery (s = u - u0 here, L - u on the north face)
  const bu = BRIDGE.map((s) => 84.4 - s - COURT.u0).reverse();
  const [b0, b1] = BRIDGE_N.map((u) => u - COURT.u0);
  gallery(boxes, N, { ways: [bu], wells: [[0, b0], [b1, N.l]] });
  gallery(boxes, Wc, { ends: [6.6, GAL + 0.6], wells: [[DECK_L[4][1] - COURT.v0, Wc.l]] });
  gallery(boxes, E, { ends: [GAL + 0.6, 6.6], wells: [[0, E.l]] });
  // the south wing's storey at the deck: piers on the court's line, a glass wall 6 m back, the soffit
  const s1 = e - PORTAL.u1 - 0.4, back = 6.0, A = (...a) => boxes.add(...a.slice(0, 1), S.p, S, ...a.slice(1));
  const n = Math.round(s1 / 9.5);
  for (let i = 0; i < n; i++) { const c = (s1 * (i + 0.5)) / n; A("stoneWarm", c - 0.5, c + 0.5, -1.0, 0.04, DECK - 0.1, BASE_TOP + 0.02); }
  A("stoneWarm", -GAL, s1 + 0.02, -back - 0.3, -0.66, BASE_TOP - 0.3, BASE_TOP + 0.05);
  A("renderBeige", -GAL, s1 + 0.02, -back - 0.3, -0.05, DECK - 0.4, DECK - 0.01);
  A("screenGrey", -GAL + 0.02, s1 + 0.01, -back - 0.25, -back, DECK - 0.35, BASE_TOP - 0.25);
  const panes = Math.round((s1 + GAL) / 1.6), pw = (s1 + GAL) / panes;
  for (let i = 0; i < panes; i++) A("glass", -GAL + i * pw + 0.05, -GAL + (i + 1) * pw - 0.05, -back + 0.02, -back + 0.08, DECK + 0.05, BASE_TOP - 0.4);
  boxes.flush(b);
}

/** The deck over the court, the parapets round its open edges, the bridge to the north gallery, the sunk
 * court's floor, and the wings' ground storey where they stand on the sunk court. */
export function deck(b) {
  const L = poly(DECK_L), C = COURT;
  prism(b, L, FOOT, DECK - 0.05, "stoneWarm");
  prism(b, inset(L, 0.31), DECK - 0.2, DECK, "renderBeige");
  prism(b, rect(C.u0 - 0.3, C.u1 + 0.3, C.v0 - 0.3, C.v1 + 0.3), -0.3, 0.1, "grey");
  const boxes = new Boxes(), [b0, b1] = BRIDGE_N;
  L.forEach((p, k) => {
    // not the south edge, along the south wing's open storey, nor the west end, against the west gallery
    if (k === 0 || k === L.length - 1) return;
    const f = frameOf(p, L[(k + 1) % L.length]), last = k === L.length - 2;
    // the north edge leaves a gap for the bridge (it runs from u 68 to u 54: s = 68 - u)
    const runs = k === 2 ? [[-0.3, 68 - b1], [68 - b0, f.l + 0.3]] : [[-0.3, last ? f.l - 0.3 : f.l + 0.3]];
    for (const [s0, s1] of runs) {
      boxes.add("brickTaupe", p, f, s0, s1, -0.3, 0.02, DECK - 0.1, DECK + 1.1);
      boxes.add("roofGreen", p, f, s0 - 0.06, s1 + 0.06, -0.36, 0.06, DECK + 1.1, DECK + 1.22);
    }
  });
  // the bridge to the north gallery, and its rails
  ub(boxes, "renderBeige", b0, b1, 40.4, C.v1 + 0.1, DECK - 0.25, DECK - 0.01);
  for (const u of [b0 + 0.05, b1 - 0.1]) {
    ub(boxes, "paint", u, u + 0.05, 40.45, C.v1 - 0.05, DECK + 1.0, DECK + 1.05);
    for (let k = 0; k <= 4; k++) { const v = 40.5 + ((C.v1 - 40.75) * k) / 4; ub(boxes, "paint", u + 0.005, u + 0.045, v, v + 0.05, DECK - 0.02, DECK + 1.0); }
  }
  // the wings' ground storey on the sunk court, under the galleries' deck storey
  const { courtN: N, courtW: Wc, courtE: E } = FACES;
  paleFace(boxes, N, FOOT, DECK - 0.45, { win: WIN_G, at: 0, ends: [0.6, 0.6] });
  paleFace(boxes, E, FOOT, DECK - 0.45, { win: WIN_G, at: 0, ends: [0.6, 0.6] });
  paleFace(boxes, Wc, FOOT, DECK - 0.45, { win: WIN_G, at: 0, from: 27 - C.v0 + 0.3, ends: [0, 0.6] });
  paleFace(boxes, FACES.courtS, FOOT, DECK - 0.45, { at: 0, from: -0.6, to: COURT.u1 - DECK_L[1][0] + 0.3 });
  boxes.flush(b);
}
