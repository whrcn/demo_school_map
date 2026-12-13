// The block behind, on the north (A13 to A0 round the north side). No photograph shows it near: panorama 58 sees
// a low dark block there through trees, and panorama 49 a dark wall. It is drawn plainly, in the dark grey
// stone of the wedge, with slit windows by the cube's rule, under a flat roof.
import { Boxes } from "../../kit/plan.js";
import { BACK, BACK_TOP, FOOT, wallsOfRing } from "./common.js";
import { flat, holed, roof, slits, upright } from "./faces.js";

export function back(b) {
  const boxes = new Boxes();
  for (const w of wallsOfRing(BACK)) {
    // 0 T7-T6 and 1 T6-A13 stand against the tower and the wedge, 9 A0-T7 against the hall
    if (w.k <= 1 || w.k === 9) upright(boxes, "screenGrey", w, 0, w.l, 0, FOOT, BACK_TOP);
    else holed(boxes, "screenGrey", w, 0, w.l, FOOT, BACK_TOP, w.l > 4 ? slits(w, 80 + w.k, 0, w.l, BACK_TOP) : []);
  }
  roof(boxes, "roofGrey", BACK, flat(BACK_TOP));
  for (const w of wallsOfRing(BACK)) {
    if (w.k <= 1 || w.k === 9) continue;
    upright(boxes, "grey", w, -0.15, w.l + 0.15, 0.12, BACK_TOP - 0.2, BACK_TOP + 0.5);
  }
  boxes.flush(b);
}
