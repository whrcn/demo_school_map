// The grey walls round the building: every wall of the outline but the east front's glass block and its porch
// (parts/front.js). The south block's front (A10 to A11) and the north block's front and north face (A16 to A0)
// are seen in panoramas 48, 9 and 12; the slot in the south face (A6 to A9) in panorama 70. The west and south
// faces are seen by nothing: their windows are by the same rule as the north block's.
import { Boxes } from "../../kit/plan.js";
import { WALLS } from "./common.js";
import { curtain, greyFace, windowsOf } from "./faces.js";

/** The walls this part draws, by their first point's number, and how: "w" grey with windows by the rule,
 * "p" plain grey, "g" a curtain wall (the back of the slot, panorama 70). */
const KIND = { 0: "w", 1: "w", 2: "w", 3: "w", 4: "w", 5: "w", 6: "p", 7: "g", 8: "p", 9: "w", 10: "w", 11: "p", 16: "w", 17: "w" };

export function walls(b) {
  const boxes = new Boxes();
  for (const [k, kind] of Object.entries(KIND)) {
    const w = WALLS[k];
    if (kind === "g") {
      greyFace(boxes, w, { open: [{ s0: 0.2, s1: w.l - 0.2, y0: 0, y1: 14.8 }] });
      curtain(boxes, w, 70 + +k, 0.2, w.l - 0.2, 0.0, 14.8, { d: -0.3, floors: [5.0, 10.0] });
      continue;
    }
    const wins = kind === "w" ? windowsOf(w, +k, 1.2, w.l - 1.2) : [];
    greyFace(boxes, w, { wins });
  }
  boxes.flush(b);
}
