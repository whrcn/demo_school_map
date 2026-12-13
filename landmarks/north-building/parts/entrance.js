// The entrance: the steps up from the path to the door at the tower's foot, and the pale stone posts and lintel
// round the door (Commons 124, panorama 91). Two flights with a landing between; the count of risers is estimated.
import { Boxes, wallsOf } from "../../kit/plan.js";
import { FLOOR } from "./common.js";
import { TOWER_PLAN, HD, TW, LOCAL, PALE } from "./shapes.js";
import { DOOR } from "./tower.js";

/** The steps: risers, treads, the landings, and half the flight's width. */
export const STEPS = { riser: 0.15, tread: 0.3, head: 1.2, landing: 1.2, half: 1.25 };
const N = Math.round(FLOOR / STEPS.riser);
/** How far the steps run south of the tower's face. */
export const STEPS_RUN = STEPS.head + STEPS.landing + (N - 2) * STEPS.tread;

export function entrance(b) {
  const bx = new Boxes();
  const south = wallsOf(TOWER_PLAN)[2];
  // the posts at the door's sides; the lintel is the opening's own (tower.js)
  for (const sg of [-1, 1]) {
    const e = TW + sg * DOOR.half, s0 = sg < 0 ? e - 0.55 : e - 0.04, s1 = sg < 0 ? e + 0.04 : e + 0.55;
    bx.add(PALE, south.p, south, s0, s1, -0.4, 0.1, FLOOR - 0.12, FLOOR + DOOR.head + 0.4);
  }
  // the landing before the door, then the steps down to the path
  const S = STEPS, st = "stoneWarm";
  bx.add(st, LOCAL.p, LOCAL, -S.half - 0.5, S.half + 0.5, HD + 0.03, HD + S.head, -1, FLOOR);
  let at = HD + S.head;
  for (let k = 1; k < N; k++) {
    const d = k === N / 2 ? S.landing : S.tread;
    bx.add(st, LOCAL.p, LOCAL, -S.half, S.half, at - 0.02, at + d, -1, FLOOR - k * S.riser);
    at += d;
  }
  bx.flush(b);
}
