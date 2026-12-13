// The main entrance (web: in the middle of the north front, on the campus axis facing 北大楼, with a marble
// door surround). No reference shows it: it is drawn plainly, a pale stone surround round a red double door,
// and stone steps up to the ground floor's level over the plinth (066: the floor stands about 1 m up).
import { Boxes } from "../../kit/plan.js";
import { CROSS_WALLS, DOOR, FOOT, PLINTH, STEPS } from "./common.js";
import { LOWER } from "./layout.js";

const STONE = "claddingPale", BASE = "claddingPale", RED = "paintRed";

/** The door's wall (the middle block's north side) and the door's centre along it. */
const I = LOWER.findIndex((L) => L.door !== null);
export const DOOR_WALL = CROSS_WALLS[I], DOOR_AT = LOWER[I].door;
/** How far the steps' foot stands out of the wall. */
export const STEPS_OUT = STEPS.landing + (STEPS.n - 1) * STEPS.tread;

export function entrance(b) {
  const bx = new Boxes(), w = DOOR_WALL, m = DOOR_AT;
  const add = (mat, s0, s1, d0, d1, y0, y1) => bx.add(mat, w.p, w, s0, s1, d0, d1, y0, y1);
  const { half, top, frame, out } = DOOR;
  // the surround: two jambs and a lintel, standing out of the brick
  add(STONE, m - half - frame, m - half + 0.03, -0.05, out, PLINTH, top + frame);
  add(STONE, m + half - 0.03, m + half + frame, -0.05, out, PLINTH, top + frame);
  add(STONE, m - half + 0.03, m + half - 0.03, -0.05, out + 0.04, top - 0.03, top + frame);
  // the door: two red leaves of panels in the opening, set back
  add(RED, m - half + 0.02, m + half - 0.02, -0.24, -0.18, PLINTH, top);
  for (const s of [m - half / 2, m + half / 2]) {
    for (const [y0, y1] of [[PLINTH + 0.25, PLINTH + 1.05], [PLINTH + 1.3, top - 0.3]]) {
      add(RED, s - half / 2 + 0.15, s - half / 2 + 0.22, -0.18, -0.13, y0, y1);
      add(RED, s + half / 2 - 0.22, s + half / 2 - 0.15, -0.18, -0.13, y0, y1);
      add(RED, s - half / 2 + 0.15, s + half / 2 - 0.15, -0.18, -0.13, y0, y0 + 0.07);
      add(RED, s - half / 2 + 0.15, s + half / 2 - 0.15, -0.18, -0.13, y1 - 0.07, y1);
    }
  }
  add(RED, m - 0.03, m + 0.03, -0.18, -0.12, PLINTH, top);
  // the landing at the floor's level, and the steps down from it to the ground at the door
  const rise = PLINTH / STEPS.n;
  add(BASE, m - STEPS.half, m + STEPS.half, 0.02, STEPS.landing + 0.06, FOOT, PLINTH);
  for (let k = 1; k < STEPS.n; k++) {
    const d1 = STEPS.landing + k * STEPS.tread;
    add(BASE, m - STEPS.half + 0.01 * k, m + STEPS.half - 0.01 * k, 0.02 + 0.01 * k, d1 + 0.06, FOOT - 0.01 * k, PLINTH - k * rise);
  }
  bx.flush(b);
}
