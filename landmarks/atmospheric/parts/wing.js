// The wing D: an L of dark grey brick on the north-east of the complex, three storeys with a flat roof inside a
// parapet and a light railing on it (panorama 66 sees its north face: tall narrow windows, few, in a plain wall).
// Its west face of the east wing (D0 to D1) is the wall it shares with the entrance block, a neighbour on the map.
import { Boxes, prism } from "../../kit/plan.js";
import { FOOT, WING, WING_FLOORS, WING_ROOF, WING_TOP, ringAt, wallsOfRing } from "./common.js";
import { M } from "./materials.js";
import { window } from "./faces.js";

/** The windows: about WIN_BAY apart, WIN_W wide, from a floor + 1.0 to + 3.4 (panorama 66: six or seven narrow
 * windows along the 24.6 m north face, their heads about 3 m under the parapet's top; one runs through two
 * storeys, drawn as one a storey). */
const WIN_BAY = 3.6, WIN_W = 1.2;

export function wing(b) {
  prism(b, WING, FOOT, WING_TOP, M.wing, [ringAt(WING, 0.35)]);
  prism(b, ringAt(WING, 0.3), WING_ROOF - 0.3, WING_ROOF, M.roof);
  const x = new Boxes();
  wallsOfRing(WING).forEach((w, i) => {
    if (i === 0) return; // the shared wall
    const n = Math.floor((w.l - 3) / WIN_BAY);
    if (n < 1) return;
    const s0 = (w.l - (n - 1) * WIN_BAY) / 2;
    for (const y of WING_FLOORS)
      for (let j = 0; j < n; j++) {
        const m = s0 + j * WIN_BAY;
        window(x, w.p, w, m - WIN_W / 2, m + WIN_W / 2, 0.05, y + 1.0, y + 3.4);
      }
    // the railing on the roof, a little in from the parapet
    const ry = WING_TOP + 1.05;
    x.add(M.coping, w.p, w, 0.6, w.l - 0.6, -0.75, -0.69, ry - 0.06, ry);
    for (let s = 0.6; s <= w.l - 0.6; s += 2.0) x.add(M.coping, w.p, w, s - 0.03, s + 0.03, -0.75, -0.69, WING_ROOF - 0.05, ry);
  });
  x.flush(b);
}
