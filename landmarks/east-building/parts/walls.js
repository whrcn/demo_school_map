// The walls: grey brick round the whole outline from the ground to the eave, with the windows' openings left
// in it, the glass standing behind, and the pale stone on it (lintels, sills, two bands, small blocks at the top).
import { Boxes, inset, prism } from "../../kit/plan.js";
import { AXIS, FOOT, LINTEL, PORCH, REVEAL, RING, ROWS, SILL, SKIN, WALL_TOP } from "./common.js";
import { COLUMNS, WALLS } from "./layout.js";

const BRICK = "brickGrey", STONE = "stoneWarm";

export function walls(b) {
  // the glass: one block inside the brick, seen through every opening
  prism(b, inset(RING, REVEAL), FOOT + 0.1, WALL_TOP - 0.1, "glass");
  const bx = new Boxes();
  WALLS.forEach((w, i) => {
    const brick = (s0, s1, y0, y1) => { if (s1 > s0 && y1 > y0) bx.add(BRICK, w.p, w, s0, s1, -SKIN, 0, y0, y1); };
    let from = 0;
    COLUMNS[i].forEach((c, k) => {
      brick(from, c.s0, FOOT, WALL_TOP);
      let y = FOOT;
      for (const r of c.rows) {
        const [sill, head] = ROWS[r];
        // the brick stops a little inside the sill block, and the block goes a little into the piers
        brick(c.s0, c.s1, y, sill - 0.05);
        bx.add(STONE, w.p, w, c.s0 - 0.1, c.s1 + 0.1, -REVEAL + 0.01, 0.06, sill - SILL, sill);
        y = head;
        // a lintel block over the ground and the middle windows (168); the top windows have none
        if (r < 2) {
          bx.add(STONE, w.p, w, c.s0 - 0.12, c.s1 + 0.12, -SKIN + 0.02, 0.03, head, head + LINTEL);
          y = head + LINTEL;
        }
      }
      brick(c.s0, c.s1, y, WALL_TOP);
      from = c.s1;
      // a small stone block near the top of the pier between two windows (168)
      const next = COLUMNS[i][k + 1];
      if (next && next.s0 - c.s1 > 1.2 && next.s0 - c.s1 < 2.6) {
        const m = (c.s1 + next.s0) / 2;
        bx.add(STONE, w.p, w, m - 0.22, m + 0.22, -0.03, 0.06, ROWS[2][1] - 0.55, ROWS[2][1] - 0.1);
      }
    });
    brick(from, w.l, FOOT, WALL_TOP);
    // two bands along the wall (168): under the ground windows, and over them. They stop at the porch.
    const runs = i === 0 ? [[-0.05, AXIS - PORCH.half + 0.1], [AXIS + PORCH.half - 0.1, w.l + 0.05]] : [[-0.05, w.l + 0.05]];
    for (const [s0, s1] of runs) {
      bx.add(STONE, w.p, w, s0, s1, -0.03, 0.045, ROWS[0][0] - SILL, ROWS[0][0]);
      bx.add(STONE, w.p, w, s0, s1, -0.03, 0.045, ROWS[0][1], ROWS[0][1] + LINTEL);
    }
  });
  bx.flush(b);
}
