// The north bar's east end (panorama 38 and 76): the stair tower at the corner with its glazed lantern in an
// open frame, the glass strip and the open landings beside it, the plain end wall, and the bar's south face
// with its slits over the entrance hall.
import { Boxes } from "../../kit/plan.js";
import { FOOT, L, ROOF, PAR, NE_TOP, AX, wallE, wallS } from "./common.js";
import { put, base, plain, slits, curtain, cap } from "./walls.js";

// the tower's plan: s 129.9 to 139.9, d 0 to 8. The end wall stands back at s 137.4.
const S0 = 129.9, S1 = 139.9, D = 8, BACK = 137.4;
const BODY = ROOF + 3.6;   // where the lantern begins

export function tower(b) {
  const B = new Boxes();
  put(B, AX, "stoneWarm", S0, S1, 0, D, FOOT, BODY);
  // the open frame: four legs, a ring of beams on top and beams across it
  for (const s of [S0, S1 - 1.6]) for (const d of [0, D - 1.6]) put(B, AX, "stoneWarm", s, s + 1.6, d, d + 1.6, BODY, NE_TOP);
  for (const d of [0, D - 0.6]) put(B, AX, "stoneWarm", S0, S1, d, d + 0.6, NE_TOP - 1.0, NE_TOP);
  for (const s of [S0, S1 - 0.6]) put(B, AX, "stoneWarm", s, s + 0.6, 0, D, NE_TOP - 1.0, NE_TOP);
  for (let k = 1; k < 6; k++) put(B, AX, "stoneWarm", S0 + k * 10 / 6 - 0.12, S0 + k * 10 / 6 + 0.12, 0, D, NE_TOP - 0.9, NE_TOP - 0.4);
  // the lantern: glass with pale bars
  put(B, AX, "glassGreen", S0 + 0.9, S1 - 0.9, 0.9, D - 0.9, BODY, NE_TOP - 2.6);
  for (const y of [BODY + 0.05, BODY + 1.5, BODY + 3.0, NE_TOP - 2.65]) put(B, AX, "claddingPale", S0 + 0.85, S1 - 0.85, 0.85, D - 0.85, y, y + 0.1);
  for (let k = 0; k <= 5; k++) put(B, AX, "claddingPale", S0 + 0.86 + k * 8.2 / 5, S0 + 0.94 + k * 8.2 / 5, 0.85, D - 0.85, BODY, NE_TOP - 2.6);
  put(B, AX, "roofGrey", S0 + 0.8, S1 - 0.8, 0.8, D - 0.8, NE_TOP - 2.55, NE_TOP - 2.4);

  // the glass strip beside the tower, with a pale green band at each floor, and the pier that ends it
  const g = wallE(S1, D, D + 2);
  put(B, AX, "stoneWarm", BACK - 0.3, S1 - 0.5, D - 0.1, D + 2.4, FOOT, BODY - 0.4);
  plain(B, g, 0, 2, FOOT, 0);
  curtain(B, g, 0, 2, 0, 7 * 3.9, 7, { g: "glass", pale: "glassGreen", bay: 1, band: 1.0 });
  put(B, AX, "stoneWarm", BACK - 0.3, S1, D + 2, D + 2.4, FOOT, BODY - 0.4);
  put(B, AX, "stoneWarm", BACK - 0.3, S1, D - 0.1, D + 2.4, 7 * 3.9, BODY);
  // the open landings between the strip and the end wall, a rail on each
  for (let r = 1; r < 7; r++) {
    put(B, AX, "stoneWarm", BACK - 0.6, S1 - 0.3, D + 2.4, D + 5, L[r] - 0.25, L[r] + 0.12);
    if (r === 6) break;
    for (const y of [0.55, 1.05]) put(B, AX, "iron", S1 - 0.4, S1 - 0.35, D + 2.4, D + 5, L[r] + y, L[r] + y + 0.05);
  }
  // the plain end wall
  const e = wallE(BACK, D + 5, 21.8);
  plain(B, e, 0, e.l, FOOT, PAR);
  put(B, AX, "stoneWarm", BACK - 0.6, BACK, D + 2.4, D + 5.3, ROOF - 0.3, PAR);
  // the bar's south face over the hall: slits
  const s = wallS(21.8, 116.1, BACK);
  base(B, s, 0, s.l, { windows: false });
  slits(B, s, 0, s.l, L[1], ROOF, 5, { bay: 3.05 });
  cap(B, s, 0, s.l);
  B.flush(b);
}
