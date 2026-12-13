// The two decks one storey high, G and H: the raised court where panoramas 47 and 25 stand, paved, behind a
// brick parapet where it drops to the sunken garden (panorama 47 looking east) and to the gap at its west end;
// and H, east of the garden, reached by the wide stair under bridge D (panorama 46, bearing 285). Their walls are
// plain brick: no photograph shows an opening in them. A stair also climbs to G at its west end, by bridge E
// (panorama 34, bearing 90).
import { Boxes, inset, prism, wallsOf } from "../../kit/plan.js";
import { DECK, FOOT, G, H } from "./common.js";
import { ends } from "./facade.js";

/** The parapet: 1.1 m over the deck, 0.3 m thick, on the walls named. */
function parapets(bx, plan, which, gaps = {}) {
  const walls = wallsOf(plan);
  for (const k of which) {
    const W = walls[k], { ext0, ext1 } = ends(walls, k);
    const holes = gaps[k] ?? [];
    let s = -ext0 * 0.6;
    for (const [a, c] of [...holes, [W.l + ext1 * 0.6, W.l + ext1 * 0.6]]) {
      if (a > s) bx.add("brickTaupe", W.p, W, s, a, -0.3, 0, FOOT, DECK + 1.1);
      s = c;
    }
  }
  return walls;
}

/** A stair down from the deck on wall W, from s0 to s1, outward: steps 0.15 m high and 0.3 m deep. */
function stair(bx, W, s0, s1, rise = DECK) {
  const n = Math.round(rise / 0.15);
  for (let j = 0; j < n; j++) bx.add("renderGrey", W.p, W, s0, s1, j * 0.3 - 0.05, (j + 1) * 0.3, FOOT + 0.05, rise - (j + 1) * 0.15 + 0.001);
}

export function decks(b) {
  const bx = new Boxes();
  // G: [the line against the north wing, the west edge, the line against the south wing, the garden's west
  // edge, the garden's north edge, the notch's end]; parapets on the west edge and the garden's two edges
  const g = parapets(bx, G, [1, 3, 4], { 1: [[1.0, 8.5]] });
  stair(bx, g[1], 1.0, 8.5);
  // H: [its west edge on the garden, the line against the south wing, its east edge, the line against the north
  // wing]; the wide stair under bridge D on its east edge, between its piers
  const h = parapets(bx, H, [0, 2], { 2: [[8.4, 16.3]] });
  stair(bx, h[2], 8.4, 16.3);
  for (const plan of [G, H]) {
    prism(b, inset(plan, 0.02), FOOT, DECK - 0.2, "brickTaupe");
    prism(b, inset(plan, 0.3), DECK - 0.25, DECK + 0.03, "renderGrey");
  }
  bx.flush(b);
}
