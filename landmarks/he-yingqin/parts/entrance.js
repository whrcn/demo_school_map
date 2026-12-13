// The entrance (29, 157, 1): the round-headed door in its band of grey brick, which runs round the arch and
// down both sides to the landing; the landing before it and the wing's French windows, three steps down to the
// path, about 3.6 m wide.
import { Boxes } from "../../kit/plan.js";
import { ARC_E, FACES, FLOOR, FOOT, plateOn, springOf } from "./common.js";

const STONE = "renderGrey", BRICK = "brickGrey";
/** The steps: the landing out to 1.0 m, two treads of 0.3 m, risers of 0.15 m; from 1 m west of the door to
 * under the wing's first French window (29). */
export const STEPS = { u0: 7.3, u1: 10.9, land: 1.0, tread: 0.3, rise: FLOOR / 3 };

export function entrance(b) {
  const bx = new Boxes();
  const { u0, u1, land, tread, rise } = STEPS;
  bx.box(STONE, u0, u1, FOOT + 0.2, FLOOR, -0.1, land);
  bx.box(STONE, u0, u1, FOOT + 0.2, FLOOR - rise, land - 0.05, land + tread);
  bx.box(STONE, u0, u1, FOOT + 0.2, FLOOR - 2 * rise, land + tread - 0.05, land + 2 * tread);
  // the brick band round the door
  const f = FACES.find((x) => x.name === "mainS"), o = f.open.find((x) => x.kind === "door");
  const r = o.w / 2, sp = springOf(o), wB = 0.28, y0 = FLOOR + 0.05, n = 16, pts = [[o.s + r + wB, y0], [o.s + r + wB, sp]];
  for (let k = 1; k < n; k++) { const a = (Math.PI * k) / n; pts.push([o.s + (r + wB) * Math.cos(a), sp + (r + wB) * Math.sin(a)]); }
  pts.push([o.s - r - wB, sp], [o.s - r - wB, y0], [o.s - r + 0.02, y0], [o.s - r + 0.02, sp]);
  for (let k = n - 1; k > 0; k--) { const a = (Math.PI * k) / n; pts.push([o.s + (r - 0.02) * Math.cos(a), sp + (r - 0.02) * Math.sin(a)]); }
  pts.push([o.s + r - 0.02, sp], [o.s + r - 0.02, y0]);
  plateOn(b, BRICK, f, pts, -0.05, 0.05);
  bx.flush(b);
}

/** The door's place: the foot of the steps before it, on the frame square to the outline (u, w). */
export const DOOR_AT = [ARC_E + FACES.find((x) => x.name === "mainS").open.find((x) => x.kind === "door").s, STEPS.land + 2 * STEPS.tread];
