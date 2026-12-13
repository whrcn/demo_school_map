// The body: the dark glass the walls' openings show (a solid the brick, louvres and panes stand on), and the flat
// roofs behind the parapets. The glass stands 0.45 m behind the outline; on the podium's faces the strip under
// the grey storeys stands RECESS behind it; on the west front the main entrance is a recess cut into it.
import { prism } from "../../kit/plan.js";
import { ENTRY, FOOT, LOW, LOW_ROOF, PODIUM, RECESS, ROOF, ROUND, TALL, UPPER, WALL, at, insetBy, roundCorner } from "./common.js";

const G = 0.45;

/** The tall part's plan moved in by G (the cut over the low part by `cut`), and on the podium's faces by `red`. */
const tall = (red, cut = 0) => insetBy(TALL, [red, red, G, cut, red, red]);

export function body(b) {
  // the podium storeys: the plan with its rounded north-west corner and the entrance's recess notched into the
  // west side
  const w = WALL.west, base = tall(G, -0.1);
  const a = ENTRY.s - ENTRY.w / 2, c = ENTRY.s + ENTRY.w / 2;
  const notch = [at(w.p, w, a, -G), at(w.p, w, a, -ENTRY.depth), at(w.p, w, c, -ENTRY.depth), at(w.p, w, c, -G)];
  prism(b, [base[0], ...roundCorner(ROUND - G), ...notch, ...base.slice(2)], FOOT - 0.1, PODIUM - 0.2, "glass");
  // the dark strip between the podium and the grey storeys, and the grey storeys
  prism(b, tall(RECESS, G), PODIUM - 0.3, UPPER + 0.15, "glass");
  prism(b, tall(G, G), UPPER + 0.08, ROOF - 0.3, "glass");
  // the low part
  prism(b, insetBy(LOW, [G, G, G, -0.1]), FOOT - 0.1, LOW_ROOF - 0.3, "glass");
}

/** The flat roofs behind the parapets: no reference shows them; plain grey slabs. */
export function roof(b) {
  prism(b, insetBy(TALL, TALL.map(() => 0.3)), ROOF - 0.4, ROOF, "roofGrey");
  prism(b, insetBy(LOW, [0.3, 0.3, 0.3, -0.2]), LOW_ROOF - 0.4, LOW_ROOF, "roofGrey");
}
