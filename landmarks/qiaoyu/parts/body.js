// The body: the cores of the five masses (solids that the walls' openings show at their backs), and the flat roofs,
// each a grey roof inside a pale coping. No reference shows a roof from above; panoramas 7, 55 and 72 show the tops
// as plain edges with a thin pale line, the east wing's as a thin pale slab.
import { Boxes, prism, wallsOf } from "../../kit/plan.js";
import { CORE, E_BACK, E_ROOF, E_TOP, EAST, FOOT, PARAPET, ROOF, SOUTH, TOWER4, TOWER5, TOWER_ROOF, TOWER_TOP, WING, insetBy } from "./common.js";

/** The wing's sides that it shares with a tower (WING: C1 K4 T4B, T5W K2 K1). */
const WING_SHARED = [5, 6, 8, 9];
const wingBy = (d, shared) => insetBy(WING, WING.map((_, k) => (WING_SHARED.includes(k) ? shared : d)));
/** The towers' sides that they share with the wing (TOWER4: T4B K4 C1; TOWER5: K1 K2 T5W). */
const T4_SHARED = [2, 3], T5_SHARED = [3, 4];
const towerBy = (plan, shared, d, s) => insetBy(plan, plan.map((_, k) => (shared.includes(k) ? s : d)));
/** The east wing's side that it shares with the south wing (EAST: A10 E1). */
const eastBy = (d, shared, court = d) => insetBy(EAST, EAST.map((_, k) => (k === 4 ? shared : k === 3 ? court : d)));

export function body(b) {
  prism(b, wingBy(CORE, -0.02), FOOT - 0.1, ROOF, "brickTaupe");
  prism(b, insetBy(SOUTH, SOUTH.map(() => CORE)), FOOT - 0.1, ROOF, "brickTaupe");
  for (const [plan, shared] of [[TOWER4, T4_SHARED], [TOWER5, T5_SHARED]]) prism(b, towerBy(plan, shared, CORE - 0.04, 0), FOOT - 0.15, TOWER_ROOF, "grey");
  // the east wing's core: its two lower storeys stand back E_BACK from the court face (walls.js)
  prism(b, eastBy(CORE, -0.02, CORE + E_BACK), FOOT - 0.1, E_ROOF, "brickTaupe");
}

/** A coping along every side of a plan but those in `skip`: d0 to d1 out of the side, about the parapet's top. */
function copings(x, plan, top, skip = []) {
  wallsOf(plan).forEach((w, k) => {
    if (skip.includes(k)) return;
    x.add("claddingPale", w.p, w, -0.04, w.l + 0.04, -1.36, 0.05, top - 0.06, top + 0.1);
  });
}

export function roof(b) {
  // the four-storey wings: a flat roof a little under the parapet's back, its coping along every parapet
  prism(b, wingBy(1.28, -0.04), ROOF - 0.08, ROOF + 0.06, "roofGrey");
  prism(b, insetBy(SOUTH, SOUTH.map(() => 1.28)), ROOF - 0.08, ROOF + 0.06, "roofGrey");
  const x = new Boxes();
  copings(x, WING, PARAPET, WING_SHARED);
  copings(x, SOUTH, PARAPET);
  x.flush(b);
  // the towers: a parapet of their own smooth grey on every side (on the sides they share with the wing it stands
  // over the wing's roof), a roof inside it and a coping round its top
  for (const plan of [TOWER4, TOWER5]) {
    prism(b, plan, TOWER_ROOF - 0.1, TOWER_TOP, "grey", [insetBy(plan, plan.map(() => 0.35))]);
    prism(b, insetBy(plan, plan.map(() => 0.33)), TOWER_ROOF - 0.12, TOWER_ROOF + 0.03, "roofGrey");
    prism(b, insetBy(plan, plan.map(() => -0.05)), TOWER_TOP - 0.06, TOWER_TOP + 0.1, "claddingPale", [insetBy(plan, plan.map(() => 0.4))]);
  }
  // the east wing: a thin pale slab flush with its outline (it stands 0.3 m proud of the glazing), a grey roof on it
  prism(b, eastBy(0, 0), E_ROOF, E_TOP, "claddingPale");
  prism(b, eastBy(0.3, -0.02), E_TOP - 0.05, E_TOP + 0.02, "roofGrey");
}
