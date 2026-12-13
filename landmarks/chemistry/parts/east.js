// The small parts east of A. C: the terracotta block (panoramas 18 and 75, from the garden north-east of it;
// panorama 86 through trees): a terracotta box over a dark glazed ground storey between terracotta piers, small
// windows in rows on its east face, its north face blank. E: the
// link from A's east front to C, which no reference shows: grey, a window in each bay of four storeys. D: the
// stair tower on A's east front (panorama 38): a pale stone shaft a few metres over A's roof, a strip of glass
// up its east face, an open glazed top under a flat cap.
import { Boxes, inset, orient, prism } from "../../kit/plan.js";
import { C, C_GROUND, C_TOP, COURT_CORE, D, D_TOP, FOOT, RINGS, at, ringWalls, wall } from "./common.js";
import { punched } from "./courts.js";

/** C's windows: on its east face (panorama 86 through trees, panorama 18 from the garden) four rows of small
 * windows over the glazed ground storey, close together; its north face (panorama 18) blank over the ground
 * storey. The faces nothing shows (west, south) are drawn by the east face's rule. */
const C_ROWS = [[0.5, C_GROUND - 0.5, 2.2], [6.1, 8.1, 1.2], [9.4, 11.4, 1.2], [12.7, 14.7, 1.2], [15.8, 17.5, 1.2]];
const C_NORTH = [[0.5, C_GROUND - 0.5, 3.3]];
/** E's four storeys. */
const E_ROWS = [[1.0, 3.7], [5.2, 7.9], [9.3, 12.0], [13.4, 16.1]];

export function east(b) {
  const x = new Boxes();
  // ---- C
  prism(b, inset(C, COURT_CORE), FOOT - 0.1, C_TOP - 0.7, "glass");
  prism(b, inset(C, 0.2), C_TOP - 0.8, C_TOP - 0.5, "roofGrey");
  for (const w of ringWalls(C)) {
    const north = w.n[1] < -0.8;
    punched(x, w, { rows: north ? C_NORTH : C_ROWS, top: C_TOP, material: "frameRed", bay: north ? 4.2 : 3.0, foot: FOOT - 0.1 });
  }

  // ---- E: its plan run 2.5 m into A (behind A's loggia) and 0.5 m into C
  const e = RINGS["WAY-609088092"].outer, ax = wall(e[0], e[1]);
  const plan = orient([at(e[0], ax, -2.5, 0), at(e[1], ax, 0.5, 0), at(e[2], ax, 0.5, 0), at(e[3], ax, -2.5, 0)]);
  const top = C_TOP - 0.85;
  prism(b, inset(plan, COURT_CORE), FOOT - 0.15, top - 0.6, "glass");
  prism(b, inset(plan, 0.2), top - 0.7, top - 0.4, "roofGrey");
  for (const w of ringWalls(plan)) if (w.l > 8) punched(x, w, { rows: E_ROWS, top, foot: FOOT - 0.05 });

  // ---- D: the shaft, the glass strip in its east face, the open top
  const SHAFT = D_TOP - 2.6;
  prism(b, D, FOOT, SHAFT, "stoneWarm");
  // the strips: up the east face from the ground, up the south face over A's base (panorama 38)
  for (const [f, y0, half] of [[ringWalls(D).find((w) => w.n[0] > 0.8), 1.0, 1.0], [ringWalls(D).find((w) => w.n[1] > 0.8), 10.0, 1.2]]) {
    const mid = f.l / 2;
    x.add("stoneWarm", f.p, f, 0, mid - half, -0.1, 0.3, FOOT, SHAFT);
    x.add("stoneWarm", f.p, f, mid + half, f.l, -0.1, 0.3, FOOT, SHAFT);
    x.add("stoneWarm", f.p, f, mid - half - 0.05, mid + half + 0.05, -0.1, 0.3, SHAFT - 1.2, SHAFT);
    x.add("stoneWarm", f.p, f, mid - half - 0.05, mid + half + 0.05, -0.1, 0.3, FOOT, y0);
    x.add("glassPale", f.p, f, mid - half - 0.02, mid + half + 0.02, 0.02, 0.06, y0 - 0.05, SHAFT - 1.15);
    for (let y = y0 + 3.4; y < SHAFT - 1.5; y += 4.2) x.add("iron", f.p, f, mid - half - 0.01, mid + half + 0.01, 0.05, 0.1, y - 0.06, y + 0.06);
  }
  for (const w of ringWalls(D)) {
    x.add("stoneWarm", w.p, w, 0, 0.7, -0.7, 0, SHAFT - 0.05, D_TOP - 0.55);
  }
  prism(b, inset(D, 0.9), SHAFT - 0.05, D_TOP - 0.55, "glassPale");
  prism(b, inset(D, -0.15), D_TOP - 0.6, D_TOP, "stoneWarm");
  x.flush(b);
}
