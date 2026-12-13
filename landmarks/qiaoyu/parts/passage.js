// The passage through the south wing (panorama 7 from the court, panorama 55 from the road): open at the ground,
// with three bridges over it at each end, on the first, second and third floors. The lower ones are red-faced
// (panorama 7 shows them under ivy, which is not drawn), the top ones are a red frame with a white rail under a red
// roof slab at the wings' roof.
import { Boxes } from "../../kit/plan.js";
import { FLOORS, PE, PW, ROOF, W, onX } from "./common.js";

/** The bridges' width across the passage. */
const DEEP = 2.4;

export function passage(b) {
  const x = new Boxes();
  const w10 = W[10], w5 = W[5];
  const ends = [
    [w10, onX(w10, PE), onX(w10, PW)], // the court end: w10 runs west, so PE comes first
    [w5, onX(w5, PW), onX(w5, PE)], // the road end
  ];
  for (const [w, s0, s1] of ends) {
    FLOORS.slice(1).forEach((f, i) => {
      const topmost = i === FLOORS.length - 2;
      x.add("frameRed", w.p, w, s0 - 0.3, s1 + 0.3, -DEEP, -0.03, f - 0.6, f + 0.1);
      for (const [d0, d1] of [[-DEEP, -DEEP + 0.2], [-0.23, -0.03]]) x.add(topmost ? "paint" : "frameRed", w.p, w, s0 - 0.25, s1 + 0.25, d0, d1, f + 0.1, f + 1.05);
    });
    // the top frame's roof
    x.add("frameRed", w.p, w, s0 - 0.3, s1 + 0.3, -DEEP, -0.03, ROOF - 0.1, ROOF + 0.45);
  }
  x.flush(b);
}
