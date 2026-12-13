// The main entrance, in A's south front between two of the colonnade's piers (panorama 10: the two stone lions
// by its door at bearings 33 to 38 degrees; panorama 53's close view: glass doors under a pale lintel, the
// school's name on the fascia over the colonnade, which is not drawn): three low steps, the doors' frames in the
// glass wall, a pale canopy over them. The lions are sculpture, and not drawn.
import { Boxes } from "../../kit/plan.js";
import { A_SOUTH, CORE, ENTRY, FOOT } from "./common.js";

export function entrance(b) {
  const x = new Boxes(), w = A_SOUTH, a = ENTRY.s - ENTRY.w / 2, c = ENTRY.s + ENTRY.w / 2;
  // the steps: the landing under the colonnade, then two more down to the forecourt (the door's ground, y = 0)
  x.add("stoneWarm", w.p, w, a - 1.5, c + 1.5, -(CORE - 0.3), 1.0, FOOT + 0.05, 0.45);
  x.add("stoneWarm", w.p, w, a - 1.2, c + 1.2, 0.95, 1.5, FOOT + 0.05, 0.3);
  x.add("stoneWarm", w.p, w, a - 0.9, c + 0.9, 1.45, 2.0, FOOT + 0.05, 0.15);
  // the doors: four leaves in an iron frame in the glass wall, a transom over them
  for (let i = 0; i <= 4; i++) {
    const s = ENTRY.s - 2.8 + i * 1.4;
    x.add("iron", w.p, w, s - 0.06, s + 0.06, -(CORE - 0.02), -(CORE - 0.14), 0.45, 3.4);
  }
  x.add("iron", w.p, w, ENTRY.s - 2.86, ENTRY.s + 2.86, -(CORE - 0.02), -(CORE - 0.14), 3.4, 3.55);
  // the canopy over the doors
  x.add("stoneWarm", w.p, w, ENTRY.s - 3.3, ENTRY.s + 3.3, -(CORE - 0.3), 1.6, 3.9, 4.35);
  x.flush(b);
}
