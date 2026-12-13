// Where the windows stand on each wall. The east front's are read from panorama 91; the end walls' from
// photograph 252 (single windows, evenly spaced). No reference shows the back (west) wall: it gets the east
// front's windows by the same rule, with three windows on both floors where the front has its porch.
import {
  AXIS, CORNER, END_STEP, END_WINDOWS, GROUPS, LENGTH, NARROW, OVER_DOOR, PIER, WALLS, WIN,
} from "./common.js";

const column = (s0, rows = [0, 1]) => ({ s0, s1: s0 + WIN, rows });

/** The columns from one end of a long wall towards its middle: a pair, three threes and one alone. */
function fromEnd() {
  const out = [];
  let s = CORNER;
  GROUPS.forEach((n, g) => {
    for (let k = 0; k < n; k++) { out.push(s); s += WIN + (k + 1 < n ? NARROW : 0); }
    if (g + 1 < GROUPS.length) s += PIER;
  });
  return out;
}

/** The columns of windows on each wall, in order along it: [{ s0, s1, rows }]. rows: 0 ground, 1 upper. */
export const COLUMNS = WALLS.map((w, i) => {
  let cols = [];
  if (i === 0 || i === 2) {
    for (const s0 of fromEnd()) cols.push(column(s0), column(LENGTH - s0 - WIN));
    // over the porch on the front: three windows on the upper floor only; on the back, on both floors
    for (const k of [-1, 0, 1]) cols.push(column(AXIS + k * OVER_DOOR - WIN / 2, i === 2 ? [1] : [0, 1]));
  } else {
    const first = (w.l - (END_WINDOWS - 1) * END_STEP) / 2;
    for (let k = 0; k < END_WINDOWS; k++) cols.push(column(first + k * END_STEP - WIN / 2));
  }
  return cols.sort((a, b) => a.s0 - b.s0);
});
