// The court. The south, east and west wings face it with open galleries in white tile: a balustrade band at each
// floor with a thin rail, the corridor behind, a band at the top, square columns (panorama 73). The low block
// in the court is one storey: its roof is the paved deck, with tiled parapets under a pale green coping where it
// looks down into the two open wells.
import { Boxes, frameOf, inset, prism } from "../../kit/plan.js";
import { CNW, COURT, DECK, EAVES, FLOOR, FOOT, GALLERY, LEVELS, LOW, STOREY, TOP, WALL } from "./common.js";
import { stoneFace } from "./faces.js";
import { WIN_G } from "./base.js";

/** One wing's gallery on court wall w. `ways`: openings in the back wall at the deck. `wells`: the stretches
 * that stand over an open well, where the wall goes down to the ground and the deck's corridor has a balustrade. */
function gallery(boxes, w, seed, { ways = [], wells = [] }) {
  const P = (...a) => boxes.add("paint", w.p, w, ...a), R = (...a) => boxes.add("screenGrey", w.p, w, ...a);
  const rail = (s0, s1, f) => {
    R(s0, s1, -0.15, -0.1, f + 1.3, f + 1.35);
    const n = Math.max(1, Math.round((s1 - s0) / 1.3));
    for (let i = 0; i <= n; i++) { const c = s0 + 0.03 + ((s1 - s0 - 0.06) * i) / n; R(c - 0.02, c + 0.02, -0.145, -0.105, f + 1.1, f + 1.3); }
  };
  const back = { at: -GALLERY + 0.35, inner: true };
  for (let k = 0; k < LEVELS; k++) {
    const f = FLOOR + k * STOREY;
    P(0, w.l, -0.25, 0, f - 0.55, f + 1.1);
    P(0, w.l, -GALLERY, -0.2, f - 0.5, f - 0.05);
    rail(0.6, w.l - 0.6, f);
    stoneFace(boxes, w, f - 0.5, f + STOREY - 0.5, { ...back, win: [f + 1.0, f + 2.6], pitch: 2.7, width: 1.7 });
  }
  P(0, w.l, -0.25, 0, EAVES - 0.55, TOP - 0.25);
  P(0, w.l, -GALLERY, -0.2, EAVES - 0.5, EAVES - 0.05);
  // the corner columns, the full height, and the columns under the first band
  for (const [s0, s1] of [[-0.03, 0.55], [w.l - 0.55, w.l + 0.03]]) P(s0, s1, -0.55, 0.05, DECK - 0.5, EAVES - 0.3);
  const n = Math.round(w.l / 8.1);
  for (let i = 1; i < n; i++) P((w.l * i) / n - 0.25, (w.l * i) / n + 0.25, -0.52, -0.02, DECK - 0.5, FLOOR - 0.5);
  // the deck's storey: the corridor's floor, its back wall with high strip windows and doors
  P(0, w.l, -GALLERY, -0.02, DECK - 0.5, DECK - 0.02);
  stoneFace(boxes, w, DECK - 0.5, FLOOR - 0.5, { ...back, win: [DECK + 2.5, DECK + 3.1], pitch: 4.05, width: 2.4, open: ways });
  for (let i = 0; i < n; i++) {
    const c = (w.l * (i + 0.5)) / n;
    if (ways.some(([a, b]) => c > a - 1 && c < b + 1)) continue;
    R(c - 0.5, c + 0.5, -GALLERY - 0.02, -GALLERY + 0.04, DECK - 0.01, DECK + 2.1);
  }
  for (const [s0, s1] of wells) {
    P(s0, s1, -0.25, 0, DECK - 0.55, DECK + 1.1);
    rail(s0 + 0.3, s1 - 0.3, DECK);
    stoneFace(boxes, w, FOOT, DECK - 0.55, { from: s0, to: s1, win: WIN_G, inner: true });
  }
}

/** The galleries of the south, east and west wings. */
export function galleries(b) {
  const boxes = new Boxes(), S = WALL.courtS, E = WALL.courtE, W = WALL.courtW;
  // the south wing: the bridge's way by the east corner, the way from the stair by the west corner
  gallery(boxes, S, 21, { ways: [[0.4, 6.4], [S.l - 4.6, S.l - 0.6]], wells: [COURT.notch] });
  gallery(boxes, E, 22, { ways: [[6.4, 9.8]] });
  gallery(boxes, W, 23, { wells: [[COURT.bar, W.l]] });
  boxes.flush(b);
}

/** The low block and its deck, the parapets over the wells, and the wells' floors. */
export function deck(b) {
  const B = LOW.outer;
  prism(b, B, FOOT, DECK - 0.05, "stoneWarm");
  prism(b, inset(B, 0.31), DECK - 0.2, DECK, "renderBeige");
  const boxes = new Boxes();
  for (const [i, j] of [[8, 9], [7, 8], [1, 2], [2, 3], [3, 4]]) {
    const f = frameOf(B[i], B[j]);
    boxes.add("stoneWarm", B[i], f, 0, f.l, -0.3, 0, DECK - 0.06, DECK + 1.1);
    boxes.add("roofGreen", B[i], f, -0.05, f.l + 0.05, -0.36, 0.06, DECK + 1.1, DECK + 1.22);
  }
  boxes.flush(b);
  prism(b, [CNW, B[9], B[8], B[7]], -0.3, 0.1, "grey");
  prism(b, [B[1], B[4], B[3], B[2]], -0.3, 0.1, "grey");
}
