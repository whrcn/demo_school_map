// The roofs, of red sheet (111, 112, 109: painted metal sheet, red at the verges; the slopes read darker where
// the sky is not on them). The front block: two slopes from the pediment back to a plain gable at the north
// (no reference shows the north end). The wing: a lower hipped roof with a dark soffit under its eaves.
import { Boxes, pitchedRoof } from "../../kit/plan.js";
import {
  DEPTH, DORMER, EAVE, EAST, OVER, RIDGE, ROOF_T, SB, UF, WING_CORNICE, WING_EAVE, WING_RISE, plate, slope,
} from "./common.js";

const ROOF = "roofTile", SOFFIT = "roofGrey", WALL = "claddingYellow";

export function roof(b) {
  const MID = UF / 2, K = (RIDGE - EAVE) / (MID + OVER);
  // the front block's two slopes, a little past the ridge so that they close it, and a cap on the ridge
  slope(b, ROOF, [-OVER, EAVE], [MID + 0.06, RIDGE + 0.06 * K], -DEPTH - 0.35, 0.72, ROOF_T);
  slope(b, ROOF, [MID - 0.06, RIDGE + 0.06 * K], [UF + OVER, EAVE], -DEPTH - 0.35, 0.72, ROOF_T);
  const bx = new Boxes();
  bx.box(ROOF, MID - 0.1, MID + 0.1, RIDGE - 0.02, RIDGE + 0.1, -DEPTH - 0.37, 0.74);
  // the dark gutter along the two side eaves (111: a dark line at the eaves' edge)
  bx.box(SOFFIT, -OVER - 0.06, -OVER + 0.1, EAVE - 0.2, EAVE - 0.02, -DEPTH - 0.33, 0.7);
  bx.box(SOFFIT, UF + OVER - 0.1, UF + OVER + 0.06, EAVE - 0.2, EAVE - 0.02, -DEPTH - 0.33, 0.7);
  // the north gable: a plain wall up under the slopes
  const top = (u) => RIDGE - Math.abs(u - MID) * K - 0.2;
  plate(b, WALL, [[0, 7.85], [UF, 7.85], [UF, top(UF)], [MID, top(MID)], [0, top(0)]], -DEPTH, -DEPTH + 0.3);

  // the wing's hipped roof, its west end tucked under the front block's slope
  const o = 0.5;
  const corners = [[UF - 0.3, -SB + o], [EAST + o, -SB + o], [EAST + o, -DEPTH - o], [UF - 0.3, -DEPTH - o]];
  pitchedRoof(bx, ROOF, corners, WING_EAVE, WING_RISE, { hip: 1 });
  bx.box(SOFFIT, UF - 0.3, EAST + o, WING_CORNICE[1] + 0.02, WING_EAVE - 0.01, -DEPTH - o, -SB + o);

  // the small gabled attic on the wing's roof, its gable to the east with a small window (111, 109: red sheet
  // over it and on its sides, its gable end pale, set back from the wing's east cornice). Its size is read from
  // 111 only.
  const D = DORMER;
  bx.box(ROOF, D.u0, D.u1, WING_EAVE, D.eave - 0.02, D.w0, D.w1);
  bx.box(WALL, D.u1 - 0.05, D.u1 + 0.03, WING_EAVE + 0.05, D.eave, D.w0 - 0.03, D.w1 + 0.03);
  pitchedRoof(bx, ROOF, [[D.u0, D.w1], [D.u1, D.w1], [D.u1, D.w0], [D.u0, D.w0]], D.eave, D.rise, { hip: 0, gable: WALL });
  const wm = (D.w0 + D.w1) / 2;
  bx.box("glass", D.u1 - 0.01, D.u1 + 0.055, D.eave - 0.55, D.eave - 0.05, wm - 0.25, wm + 0.25);
  bx.box("paint", D.u1 + 0.01, D.u1 + 0.09, D.eave - 0.6, D.eave - 0.52, wm - 0.3, wm + 0.3);
  bx.box("paint", D.u1 + 0.01, D.u1 + 0.09, D.eave - 0.1, D.eave - 0.03, wm - 0.3, wm + 0.3);
  for (const s of [-1, 1]) bx.box("paint", D.u1 + 0.01, D.u1 + 0.09, D.eave - 0.52, D.eave - 0.1, wm + s * 0.3 - 0.05, wm + s * 0.3 + 0.05);
  bx.flush(b);
}
