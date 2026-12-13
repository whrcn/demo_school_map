// The courts' walls, which no photograph shows: plain, a window a bay in each storey on the outer faces' rule,
// with a band at each upper floor.
import { Boxes } from "../../kit/plan.js";
import { BLOCKS, FLOORS, SLAB, STOREY, wallsOfRing } from "./common.js";
import { M } from "./materials.js";
import { window } from "./faces.js";

const BAY = 3.0, W = 1.7;
const LEVELS = [[0, 4.5], [4.5, 4.5], ...FLOORS.map((y) => [y, STOREY])];

export function court(b) {
  const x = new Boxes();
  for (const k of BLOCKS) {
    for (const w of wallsOfRing(k.hole)) {
      const n = Math.floor((w.l - 2.5) / BAY), s0 = (w.l - n * BAY) / 2;
      for (const [y, h] of LEVELS) {
        for (let j = 0; j < n; j++) {
          const m = s0 + (j + 0.5) * BAY;
          window(x, w.p, w, m - W / 2, m + W / 2, 0.04, y + 1.0, y + h - 0.6);
        }
      }
      for (const y of FLOORS) x.add(M.wall, w.p, w, 0, w.l, -0.2, 0.12, y, y + SLAB);
    }
  }
  x.flush(b);
}
