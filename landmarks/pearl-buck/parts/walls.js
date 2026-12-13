// The walls (5, 6, 7, 4): grey-blue brick from the stone base to the eaves, cut round the openings; the rough
// grey stone base, standing a little proud, from the ground to about the floor, cut round its vents and the
// basement's door; the brick band between the storeys; over each window a flat arch of brick on end and under
// it a brick sill, both proud of the wall.
import { Boxes } from "../../kit/plan.js";
import { BAND, EAVE, FOOT, PLINTH, SKIN, WALLS, pieces, reach } from "./common.js";

const BRICK = "brickGreyLight", STONE = "stoneGreyBuff";
/** How far the base, the band, the arches and the sills stand out of the brick. */
const BASE_OUT = 0.06, BAND_OUT = 0.05, ARCH_OUT = 0.03, SILL_OUT = 0.07;

export function walls(b) {
  const bx = new Boxes();
  for (const f of WALLS) {
    const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, f.p, f, s0, s1, d0, d1, y0, y1);
    const inBase = f.open.filter((o) => o.y1 <= PLINTH), inBrick = f.open.filter((o) => o.y0 >= PLINTH);
    // the brick, from inside the base to under the eaves' slab
    for (const p of pieces(f.l, inBrick, PLINTH - 0.1, EAVE - 0.02)) if (p.b - p.a > 1e-4 && p.y1 > p.y0) add(BRICK, p.a, p.b, -SKIN, 0, p.y0, p.y1);
    // the stone base, round the outer corners
    const [b0, b1] = reach(f, BASE_OUT, -BASE_OUT);
    for (const p of pieces(f.l, inBase, FOOT, PLINTH)) {
      const a = p.a === 0 ? b0 : p.a, c = p.b === f.l ? b1 : p.b;
      if (c - a > 1e-4 && p.y1 > p.y0) add(STONE, a, c, -SKIN - 0.02, BASE_OUT, p.y0, p.y1);
    }
    // the band between the storeys
    const [c0, c1] = reach(f, BAND_OUT);
    add(BRICK, c0, c1, -0.1, BAND_OUT, BAND - 0.1, BAND + 0.1);
    // arches over and sills under the windows
    for (const o of inBrick) {
      const s0 = o.s - o.w / 2, s1 = o.s + o.w / 2;
      add(BRICK, s0 - 0.12, s1 + 0.12, -0.1, ARCH_OUT, o.y1, o.y1 + 0.24);
      if (o.kind !== "door") add(BRICK, s0 - 0.07, s1 + 0.07, -0.1, SILL_OUT, o.y0 - 0.11, o.y0);
    }
  }
  bx.flush(b);
}
