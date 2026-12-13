// The body: the window wall behind the brick (a solid the brick, louvres and panels stand on), the flat roof, and
// the south face's ground storey, set back behind fins and piers under the brick of the storeys over it.
import { prism, Boxes } from "../../kit/plan.js";
import { CORE, FOOT, GROUND, RING, ROOF, UNDER, WALL, insetBy } from "./common.js";

const SOUTH = 2; // the south wall's place in RING's order

/** The window wall: the outline moved in by CORE, the glass of the bands; on the south face the ground storey's
 * glass stands UNDER farther back. The two overlap from GROUND - 0.1 to GROUND + 0.1, inside the soffit. */
export function body(b) {
  prism(b, insetBy(RING, RING.map(() => CORE)), GROUND - 0.1, ROOF - 0.3, "glass");
  prism(b, insetBy(RING, RING.map((_, k) => (k === SOUTH ? CORE + UNDER : CORE))), FOOT - 0.2, GROUND + 0.1, "glass");
}

/** The flat roof behind the parapet: no reference shows it; a plain grey slab. */
export function roof(b) {
  prism(b, insetBy(RING, RING.map(() => 0.4)), ROOF - 0.35, ROOF + 0.1, "roofGrey");
}

/** The south face's ground storey (panorama 88): a dark glass wall behind a row of slender grey fins from the
 * ground to the soffit, with brick piers between, all under the brick of the upper storeys, which stands out over
 * them. Fins 0.45 m apart, piers about 12 m apart: read from panorama 88. */
export function undercroft(b) {
  const w = WALL.south, x = new Boxes();
  // the soffit: the brick over the set-back storey, its back inside the glass wall
  x.add("renderRed", w.p, w, 0, w.l, -(CORE + UNDER + 0.1), 0, GROUND - 0.3, GROUND + 0.9);
  const piers = Math.round(w.l / 12), bay = w.l / piers;
  for (let k = 1; k < piers; k++) x.add("screenGrey", w.p, w, k * bay - 0.45, k * bay + 0.45, -2.2, -1.2, FOOT - 0.25, GROUND - 0.2);
  const fins = Math.floor((w.l - 0.6) / 0.45);
  for (let k = 0; k <= fins; k++) {
    const s = 0.3 + k * 0.45;
    if (Math.abs(((s + bay / 2) % bay) - bay / 2) < 0.6) continue; // a pier stands here
    x.add("screenGrey", w.p, w, s - 0.03, s + 0.03, -1.75, -1.3, FOOT - 0.25, GROUND - 0.25);
  }
  // a rail across the fins at the head of the doors, as panorama 88 shows a line there
  x.add("screenGrey", w.p, w, 0.2, w.l - 0.2, -1.78, -1.32, 3.0, 3.12);
  x.flush(b);
}
