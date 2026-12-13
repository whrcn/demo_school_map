// The body: the dark glass the walls' openings show (a solid that the frame, the red panels and the screens stand on,
// CORE behind the outline on every wall, the courts' too), the flat roof behind the parapet, and a plant room on the
// roof near the north-west corner (panoramas 24 and 71 see a block standing over the parapet there).
import { Boxes, inset, prism } from "../../kit/plan.js";
import { CORE, COURTS, FOOT, OUTER, ROOF, WEST } from "./common.js";

export function body(b) {
  prism(b, inset(OUTER, CORE), FOOT - 0.1, ROOF - 0.2, "glass", COURTS.map((h) => inset(h, CORE)));
}

/** The flat roof: no reference shows it; a plain grey slab whose edges run into the parapet's brick. */
export function roof(b) {
  prism(b, inset(OUTER, 0.4), ROOF - 0.35, ROOF, "roofGrey", COURTS.map((h) => inset(h, 0.4)));
  // the plant room: from about 3 to 16 m along the west front, set back 4 m, some 3 m over the roof (panorama 24's
  // close view: a plain block in the frame's grey, about a storey tall, behind the north-west corner)
  const x = new Boxes();
  x.add("concreteMauve", WEST.p, WEST, 3, 16, -13, -4, ROOF - 0.1, ROOF + 3.1);
  x.add("roofGrey", WEST.p, WEST, 2.95, 16.05, -13.05, -3.95, ROOF + 3.1, ROOF + 3.25);
  x.flush(b);
}
