// The steps before the two doors (52, the east door; museum: the same kind at the south door): five grey granite
// risers up to a narrow landing, between two grey stone cheeks that step down toward the front; a carved stone
// slab down their middle (its lotus and water carving is not drawn); a drum stone on each cheek beside the door,
// drawn as a plain block with a round-topped upright on it. They stand out of the outline, as an entrance's steps
// do. The bell pavilion and its platform, before the east door in 52, have no outline on the map and are not drawn.
import * as THREE from "three";
import { Boxes } from "../../kit/plan.js";
import { FOOT, FLOOR, STEPS } from "./common.js";
import { HD, HW, WALLS, PALE, STEP, CHEEK, panel, archPts } from "./shapes.js";

const RISE = FLOOR / STEPS.n;

/** The steps before the door at x on the wall w. Shapes are drawn in (out of the wall, y) on a frame whose way is
 * the wall's outward one; they are extruded across it, d = x - u along the wall. */
function flight(b, w, x) {
  const bx = new Boxes();
  const { n, tread, landing, half, cheek, slab } = STEPS;
  const run = landing + n * tread;
  const F = { p: [w.p[0] + x * w.t[0], w.p[1] + x * w.t[1]], t: w.n, n: [-w.n[1], w.n[0]] };
  const shape = (pts) => new THREE.Shape(pts.map(([s, y]) => new THREE.Vector2(s, y)));
  // the landing and each step, a solid down to under the foot of the walls, into the cheeks at their ends
  for (let j = 0; j <= n; j++) bx.add(STEP, F.p, F, -0.06, landing + j * tread, -half - 0.05, half + 0.05, FOOT - 0.05, FLOOR - j * RISE);
  for (const sg of [-1, 1]) {
    // the cheek: level beside the landing, then down along the steps
    const d0 = sg * half, d1 = sg * (half + cheek);
    panel(b, CHEEK, F, shape([[-0.03, FOOT - 0.08], [run + 0.05, FOOT - 0.08], [run + 0.05, 0.35], [landing + 0.3, FLOOR + 0.15], [-0.03, FLOOR + 0.15]]), Math.min(d0, d1), Math.max(d0, d1));
    // the drum stone on the cheek beside the door
    const dc = sg * (half + cheek / 2);
    bx.add(PALE, F.p, F, 0.05, 0.75, dc - 0.2, dc + 0.2, FLOOR + 0.15, FLOOR + 0.35);
    panel(b, PALE, F, new THREE.Shape(archPts(0.4, 0.56, FLOOR + 0.35, FLOOR + 1.15)), dc - 0.12, dc + 0.12);
  }
  // the carved slab down the middle of the steps, its top a little over the steps' noses
  const nose = (s) => FLOOR - (FLOOR / (n * tread)) * (s - landing);
  const s0 = landing - 0.1, s1 = run + 0.02;
  panel(b, CHEEK, F, shape([[s0, FOOT - 0.02], [s1, FOOT - 0.02], [s1, nose(s1) + 0.06], [s0 + 0.1, FLOOR + 0.06], [s0, FLOOR + 0.06]]), -slab, slab);
  bx.flush(b);
}

export function steps(b) {
  flight(b, WALLS.east, HW);
  flight(b, WALLS.south, HD);
}
