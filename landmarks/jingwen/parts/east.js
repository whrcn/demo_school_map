// The dark grey wedge east of the tower and the framed cube at its east end (panoramas 59, 45, 58, 85 and 63).
// The wedge's roof climbs eastward from 8 m to the cube's 25 m, so that its long south face (A8-A9) is a great
// triangle of dark grey stone over a glazed ground storey set back under it. The cube's east face (A10-A11) is a
// deep frame round a glass wall; its north-east face has narrow slit windows. The north face and the walls the
// photographs do not show have slits by the same rule.
import { Boxes } from "../../kit/plan.js";
import { CUBE, EAST, EAST_BASE, EAST_FALL, EAST_LOW, EAST_TOP, FOOT, eastOff, eastTop, wallsOfRing } from "./common.js";
import { across, curtain, end, holed, roof, slits, upright } from "./faces.js";

/** The wedge's top: eastTop, bending where its slope begins (the line A9-A13) and ends. */
export const EAST_T = { at: eastTop, cuts: [eastOff, (x, z) => eastOff(x, z) - (EAST_TOP - EAST_LOW) / EAST_FALL] };

export function east(b) {
  const boxes = new Boxes();
  for (const w of wallsOfRing(EAST)) {
    const k = w.k; // 0 A6-A7, 1 A7-A8, 2 A8-A9, 3 A9-A10, 4 A10-A11, 5 A11-A12, 6 A12-A13, 7 A13-T6, 8 T6-A6
    if (k === 2) {
      // the long south face over its glazed ground storey, set back
      const s0 = 1.0, s1 = w.l - 1.0, B = EAST_BASE;
      upright(boxes, "screenGrey", w, 0, s0, 0, FOOT, EAST_T);
      upright(boxes, "screenGrey", w, s1, w.l, 0, FOOT, EAST_T);
      upright(boxes, "screenGrey", w, s0, s1, 0, B.top, EAST_T);
      curtain(boxes, w, 22, s0, s1, FOOT, B.top, { d: -B.back, col: 1.8, row: B.top - FOOT, glass: "glass", share: 0.2 });
      across(boxes, "screenGrey", w, s0, s1, -B.back, 0.01, B.top);
      end(boxes, "screenGrey", w, s0, -B.back, 0, FOOT, B.top);
      end(boxes, "screenGrey", w, s1, -B.back, 0, FOOT, B.top, true);
    } else if (k === 4) {
      // the cube's east face: two piers and a deep head round a glass wall set back
      const s0 = CUBE.pierS, s1 = w.l - CUBE.pierN, g = CUBE.glassTop;
      upright(boxes, "screenGrey", w, 0, s0, 0, FOOT, EAST_T);
      upright(boxes, "screenGrey", w, s1, w.l, 0, FOOT, EAST_T);
      upright(boxes, "screenGrey", w, s0, s1, 0, g, EAST_T);
      curtain(boxes, w, 44, s0, s1, FOOT, g, { d: -CUBE.back, col: 1.65, row: 1.55, share: 0.06, floors: [4.6, 9.2, 13.8] });
      across(boxes, "screenGrey", w, s0, s1, -CUBE.back, 0.01, g);
      end(boxes, "screenGrey", w, s0, -CUBE.back, 0, FOOT, g);
      end(boxes, "screenGrey", w, s1, -CUBE.back, 0, FOOT, g, true);
    } else if (k === 5 || k === 6 || k === 0) {
      const ymax = Math.min(eastTop(...w.p), eastTop(...w.q));
      holed(boxes, "screenGrey", w, 0, w.l, FOOT, EAST_T, slits(w, 60 + k, 0, w.l, ymax));
    } else upright(boxes, "screenGrey", w, 0, w.l, 0, FOOT, EAST_T);
  }
  roof(boxes, "screenGrey", EAST, EAST_T);
  // a slim coping round the roof's edge, on the outside walls
  for (const w of wallsOfRing(EAST)) {
    if (w.k >= 7) continue;
    const cap = { at: (x, z) => eastTop(x, z) + 0.3, cuts: EAST_T.cuts };
    upright(boxes, "grey", w, -0.15, w.l + 0.15, 0.12, EAST_T, cap);
  }
  boxes.flush(b);
}
