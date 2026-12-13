// The two open bridges between the north and south wings (D, E): walkways at the third, fourth and fifth
// floors and a roof at the wings' eaves, each slab with a pale edge, glass railings on both sides, carried on two
// brick piers on each side that rise from the ground to the roof (panorama 46, bearing 285: bridge D; panorama 34,
// bearing 90 and panorama 47, bearing 270: bridge E).
import { Boxes, wallsOf } from "../../kit/plan.js";
import { D, E, EAVES, FOOT, LEVELS, STOREY } from "./common.js";

function bridge(bx, plan) {
  const walls = wallsOf(plan);
  // the long side that runs from one wing to the other, and the bridge's width across it
  const k = walls[0].l > walls[1].l ? 0 : 1, W = walls[k], O = walls[k + 2], wide = walls[k + 1].l;
  const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, W.p, W, s0, s1, d0, d1, y0, y1);
  for (let f = 2; f < LEVELS; f++) {
    const y = f * STOREY;
    add("claddingPale", -0.3, W.l + 0.3, -wide + 0.02, -0.02, y - 0.4, y + 0.12);
    // glass railings on both sides, a dark rail on top
    for (const [d0, d1] of [[-0.25, -0.2], [-wide + 0.2, -wide + 0.25]]) {
      add("glassPale", 0, W.l, d0, d1, y + 0.12, y + 1.05);
      add("screenGrey", 0, W.l, d0 - 0.03, d1 + 0.03, y + 1.05, y + 1.12);
    }
  }
  add("brickTaupe", -0.3, W.l + 0.3, -wide + 0.02, -0.02, EAVES - 0.5, EAVES + 0.4);
  // the piers, 1.2 m square, at a third and two thirds of the span, on both sides
  for (const f of [0.3, 0.7]) {
    const s = W.l * f;
    add("brickTaupe", s - 0.6, s + 0.6, -1.0, 0.2, FOOT, EAVES - 0.5);
    add("brickTaupe", s - 0.6, s + 0.6, -wide - 0.2, -wide + 1.0, FOOT, EAVES - 0.5);
  }
  return O;
}

export function bridges(b) {
  const bx = new Boxes();
  for (const plan of [D, E]) bridge(bx, plan);
  bx.flush(b);
}
