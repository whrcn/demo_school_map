// The door at the foot of the east face (163): a pair of glass doors under a glazed light, in dark frames, at the
// foot of the window column, two low steps before it. No canopy is seen. It is the only door any reference shows;
// whether the building's main entrance is on another face is not known.
import { A, Boxes, MID, box } from "./common.js";
import { DOOR } from "./base.js";

export function entrance(b) {
  const x = new Boxes();
  const w = 1.0, b0 = MID - w, b1 = MID + w, [y0, y1] = DOOR;
  const F = (a0, a1, bb0, bb1, z0, z1) => box(x, "iron", A + a0, A + a1, bb0, bb1, z0, z1);
  // the frame round the opening, its middle post, the transom under the light
  F(-0.32, -0.22, b0, b0 + 0.12, y0, y1); F(-0.32, -0.22, b1 - 0.12, b1, y0, y1);
  F(-0.32, -0.22, MID - 0.05, MID + 0.05, y0, 2.6);
  F(-0.32, -0.22, b0, b1, 2.6, 2.72); F(-0.32, -0.22, b0, b1, y1 - 0.12, y1);
  // two low steps before it
  box(x, "granite", A - 0.1, A + 1.35, b0 - 0.6, b1 + 0.6, -0.4, -0.15);
  box(x, "granite", A - 0.1, A + 0.7, b0 - 0.6, b1 + 0.6, -0.4, 0.0);
  x.flush(b);
}
