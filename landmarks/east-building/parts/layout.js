// Where the windows stand on each wall of the outline. The west front's are read from photograph 168.
// No reference shows the other walls: they get the west front's windows by the same rule (bays 3.5 m apart).
import { wallsOf } from "../../kit/plan.js";
import { AXIS, BAY, FIRST_BAY, NARROW, NARROW_STEP, RING, WIDE, plan } from "./common.js";

export const WALLS = wallsOf(RING);

const column = (centre, width, rows = [0, 1, 2]) => ({ s0: centre - width / 2, s1: centre + width / 2, rows, lights: width > 1.4 ? 3 : 2 });
/** How far along wall w the point at s on the west front lies (for the back walls, which run beside it). */
const along = (w, s) => { const p = plan(s, 0); return (p[0] - w.p[0]) * w.t[0] + (p[1] - w.p[1]) * w.t[1]; };
const about = (w, offsets, width = WIDE) => offsets.map((o) => column(w.l / 2 + o, width));

/** The columns of windows on each wall, in order along it: [{ s0, s1, rows, lights }]. rows: 0 ground, 1, 2. */
export const COLUMNS = WALLS.map((w, i) => {
  let cols = [];
  if (i === 0) {
    // the west front: six wide windows a side, and three narrow ones over the door (none on the ground floor there)
    for (let k = 0; k < 6; k++) for (const side of [-1, 1]) cols.push(column(AXIS + side * (FIRST_BAY + k * BAY), WIDE));
    for (const k of [-1, 0, 1]) cols.push(column(AXIS + k * NARROW_STEP, NARROW, [1, 2]));
  } else if (i === 1 || i === 7) cols = about(w, [-5.25, -1.75, 1.75, 5.25]);            // the two end walls
  else if (i === 2) for (let k = 1; k < 6; k++) cols.push(column(along(w, AXIS + FIRST_BAY + k * BAY), WIDE));   // the south wing's back
  else if (i === 6) for (let k = 2; k < 6; k++) cols.push(column(along(w, AXIS - FIRST_BAY - k * BAY), WIDE));   // the north wing's back
  else if (i === 3) cols = about(w, [0]);                                               // the middle block's south side
  else if (i === 5) cols = about(w, [-1.75, 1.75]);                                     // the middle block's north side
  else cols = [...about(w, [-FIRST_BAY, FIRST_BAY]), ...about(w, [-NARROW_STEP, 0, NARROW_STEP], NARROW)];  // its back
  return cols.sort((a, b) => a.s0 - b.s0);
});
