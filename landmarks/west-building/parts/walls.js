// The walls: grey brick round the whole outline from a stone plinth to the eave, the windows' openings left in
// it, the glass standing behind, and the pale stone on it (252, p91): a band under the ground windows and one
// over them, a sill under each upper window, a block at the head of each wide pier, a band at the wall's top and
// a row of small blocks under the eave. The bands stop at the porch.
import { Boxes, inset, prism } from "../../kit/plan.js";
import {
  AXIS, DENTIL, FOOT, FRIEZE, HEAD_BAND, PLINTH, PORCH, RECT, REVEAL, ROWS, SILL, SKIN, WALLS, WALL_TOP,
} from "./common.js";
import { COLUMNS } from "./layout.js";

const BRICK = "brickGrey", STONE = "claddingPale", BASE = "concrete";

export function walls(b) {
  // the glass: one block inside the brick, seen through every opening
  prism(b, inset(RECT, REVEAL), FOOT + 0.1, WALL_TOP - 0.1, "glass");
  const bx = new Boxes();
  WALLS.forEach((w, i) => {
    const add = (m, s0, s1, d0, d1, y0, y1) => { if (s1 > s0 && y1 > y0) bx.add(m, w.p, w, s0, s1, d0, d1, y0, y1); };
    const brick = (s0, s1, y0, y1) => add(BRICK, s0, s1, -SKIN, 0, y0, y1);
    const low = PLINTH - 0.05;
    let from = 0;
    const cols = COLUMNS[i];
    // the brick under the band at the wall's top is cut round the openings; above it, one run of brick
    const top = FRIEZE[0] + 0.05;
    brick(0, w.l, top - 0.03, WALL_TOP);
    cols.forEach((c, k) => {
      brick(from, c.s0, low, top);
      let y = low;
      for (const r of [0, 1]) {
        const [sill, head] = ROWS[r];
        if (!c.rows.includes(r)) continue;
        brick(c.s0, c.s1, y, sill - 0.05);
        // the sill: a stone block under the opening, going a little into the piers
        add(STONE, c.s0 - 0.1, c.s1 + 0.1, -REVEAL + 0.01, r === 0 ? 0.05 : 0.07, sill - SILL, sill);
        y = head;
        // over a ground window, the band over the ground windows closes the opening's head
        if (r === 0) { add(STONE, c.s0 - 0.05, c.s1 + 0.05, -REVEAL + 0.01, 0.05, head, head + HEAD_BAND); y = head + HEAD_BAND - 0.05; }
      }
      brick(c.s0, c.s1, y, top);
      from = c.s1;
      // a pale block at the head of a wide pier (p91: at the upper windows' heads)
      const next = cols[k + 1];
      if (next && next.s0 - c.s1 > 1.0 && next.s0 - c.s1 < 2.6) {
        const m = (c.s1 + next.s0) / 2;
        add(STONE, m - 0.3, m + 0.3, -0.04, 0.05, ROWS[1][1] - 0.3, ROWS[1][1]);
      }
    });
    brick(from, w.l, low, top);
    // the same pale band at the upper windows' heads across each corner pier, round the corner (252)
    add(STONE, -0.06, cols[0].s0 - 0.3, -0.04, 0.05, ROWS[1][1] - 0.3, ROWS[1][1]);
    add(STONE, cols.at(-1).s1 + 0.3, w.l + 0.06, -0.04, 0.05, ROWS[1][1] - 0.3, ROWS[1][1]);

    // the plinth (stone, a little proud of the brick) and the bands under and over the ground windows, all
    // stopping at the porch on the east front
    const runs = i === 2 ? [[-0.05, AXIS - PORCH.half + 0.1], [AXIS + PORCH.half - 0.1, w.l + 0.05]] : [[-0.05, w.l + 0.05]];
    for (const [s0, s1] of runs) {
      add(BASE, s0 - 0.03, s1 + 0.03, -SKIN + 0.04, 0.08, FOOT - 0.05, PLINTH);
      add(STONE, s0, s1, -0.03, 0.05, ROWS[0][0] - SILL, ROWS[0][0]);
      add(STONE, s0, s1, -0.03, 0.05, ROWS[0][1], ROWS[0][1] + HEAD_BAND);
    }
    // the band at the wall's top, and the row of small blocks on it under the eave
    add(STONE, -0.06, w.l + 0.06, -0.03, 0.06, FRIEZE[0], FRIEZE[1]);
    const n = Math.floor((w.l - 0.4) / DENTIL.step);
    const s0 = (w.l - (n - 1) * DENTIL.step - DENTIL.w) / 2;
    for (let k = 0; k < n; k++) {
      const s = s0 + k * DENTIL.step;
      add(STONE, s, s + DENTIL.w, -0.03, DENTIL.out, DENTIL.y0, DENTIL.y1);
      if (k + 1 < n) add(STONE, s + DENTIL.step / 2, s + DENTIL.step / 2 + DENTIL.w, -0.03, DENTIL.out2, DENTIL.y1, DENTIL.y2);
    }
  });
  bx.flush(b);
}
