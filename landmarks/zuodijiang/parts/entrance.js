// The entrance in the inner corner (panorama 11): a dark grey block two storeys high in front of the east wing's
// north face, its glass behind slender grey fins, a plain band over them where the building's name is (drawn
// without its words), a dark canopy over the doors and a few steps.
import { Boxes, prism, wallsOf } from "../../kit/plan.js";
import { FOOT, PORCH, insetBy } from "./common.js";

/** Which of the block's sides stand free: the ones facing north (the front) and east. The others lie 0.3 m inside
 * the two wings. */
const free = (w) => w.n[1] < -0.7 || w.n[0] > 0.7;

export function entrance(b) {
  const plan = PORCH.plan, walls = wallsOf(plan), x = new Boxes();
  const { band, top, door } = PORCH;
  // the glass, set back 0.6 m behind the free sides, and the band over it
  prism(b, insetBy(plan, walls.map((w) => (free(w) ? 0.6 : -0.1))), FOOT - 0.15, band + 0.2, "glass");
  prism(b, plan, band, top, "brickDark"); // its sides inside the wings lie 0.1 m off the glass's
  for (const w of walls.filter(free)) {
    const front = w.n[1] < -0.7;
    // a dark pier at each end of the side, up into the band
    for (const s of [0, w.l - 0.6]) x.add("brickDark", w.p, w, s, s + 0.6, -0.6, 0, FOOT - 0.1, band + 0.1);
    // the doors' bay: the middle of the front, under the canopy
    const d0 = w.l / 2 - 2.3, d1 = w.l / 2 + 2.3;
    for (let s = 0.85; s < w.l - 0.8; s += 0.5) {
      const atDoor = front && s > d0 && s < d1;
      x.add("screenGrey", w.p, w, s - 0.035, s + 0.035, -0.5, -0.15, atDoor ? door + 0.25 : 0.3, band + 0.05);
    }
    // a rail across the fins at the doors' head
    x.add("screenGrey", w.p, w, 0.5, w.l - 0.5, -0.52, -0.17, door - 0.12, door);
    if (front) {
      // the canopy over the doors, its back in the glass
      x.add("iron", w.p, w, d0, d1, -0.7, 2.0, door + 0.05, door + 0.25);
      // the steps up to the doors: y = 0 is the pavement at their foot
      x.add("grey", w.p, w, d0 - 0.8, d1 + 0.8, -0.65, 1.3, FOOT - 0.05, 0.3);
      x.add("grey", w.p, w, d0 - 1.1, d1 + 1.1, 1.3, 1.65, FOOT - 0.05, 0.15);
    }
  }
  x.flush(b);
}
