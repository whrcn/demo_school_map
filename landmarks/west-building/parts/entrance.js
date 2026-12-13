// The entrance in the middle of the east front (p91, 254): a white stone porch of two broad piers and a lintel,
// a small hipped roof of dark tiles on it, and a tall double door in dark red. p91 shows the door solid, with
// panels, and a white stone wall over it up to the lintel. The plaques on the piers are not drawn.
import { Boxes } from "../../kit/plan.js";
import { AXIS, FOOT, PORCH as P, WALLS, at } from "./common.js";
import { solid, up } from "./shapes.js";

const WHITE = "paint", RED = "paintRed", TILE = "roofDark";

export function entrance(b) {
  const bx = new Boxes(), w = WALLS[2];
  /** A box on the east front: s from the door's axis, d out of the wall. */
  const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, w.p, w, AXIS + s0, AXIS + s1, d0, d1, y0, y1);
  const inner = P.half - P.pier, lintel = P.top - 0.5;
  for (const side of [-1, 1]) {
    const pier = side < 0 ? [-P.half, -inner] : [inner, P.half];
    add(WHITE, pier[0] - 0.04, pier[1] + 0.04, -0.05, P.out + 0.04, FOOT - 0.09, P.plinth);
    add(WHITE, pier[0], pier[1], -0.05, P.out, P.plinth, lintel + 0.02);
    // the white wall between the pier and the door, set back from the pier's face
    const jamb = side < 0 ? [-inner - 0.02, -P.door] : [P.door, inner + 0.02];
    add(WHITE, jamb[0], jamb[1], -0.05, 0.45, FOOT - 0.09, lintel + 0.02);
    // one leaf of the door: a frame round two sunk panels
    const leaf = side < 0 ? [-P.door, 0] : [0, P.door];
    add(RED, leaf[0], leaf[1], 0.02, 0.06, P.step - 0.02, P.doorTop);
    add(RED, leaf[0], leaf[0] + 0.14, 0.06, 0.11, P.step, P.doorTop);
    add(RED, leaf[1] - 0.14, leaf[1], 0.06, 0.11, P.step, P.doorTop);
    for (const y of [P.step, 1.5, P.doorTop - 0.16]) add(RED, leaf[0] + 0.14, leaf[1] - 0.14, 0.06, 0.11, y, y + 0.16);
  }
  // the lintel across the piers, and the white wall over the door up to it
  add(WHITE, -P.half, P.half, -0.05, P.out, lintel, P.top);
  add(WHITE, -P.door - 0.02, P.door + 0.02, -0.05, 0.45, P.doorTop, lintel + 0.02);
  // the landing between the piers and one step before it
  add("concrete", -inner - 0.06, inner + 0.06, 0.01, P.out + 0.35, FOOT - 0.1, P.step);
  add("concrete", -inner - 0.35, inner + 0.35, P.out + 0.06, P.out + 0.65, FOOT - 0.15, P.step / 2);

  // the small roof: a thin slab on the lintel, a slope to the front and one to each side, a flat top at the wall
  const pt = (s, d, y) => at(AXIS + s, -d, y);
  const eave = P.half + 0.25, front = P.out + 0.35, y0 = P.top + 0.03, top = 2.2, back = 0.3, y1 = P.top + 0.82;
  const rect = (s, d0, d1, y) => [pt(-s, d0, y), pt(s, d0, y), pt(s, d1, y), pt(-s, d1, y)];
  solid(bx, TILE, rect(eave, -0.02, front, P.top - 0.06), rect(eave, -0.02, front, y0));
  up(bx, TILE, [pt(-eave, front, y0), pt(eave, front, y0), pt(top, back, y1), pt(-top, back, y1)]);
  for (const side of [-1, 1]) up(bx, TILE, [pt(side * eave, front, y0), pt(side * eave, -0.02, y0), pt(side * top, -0.02, y1), pt(side * top, back, y1)]);
  up(bx, TILE, rect(top, -0.02, back, y1));
  for (let s = -top + 0.15; s < top; s += 0.3) {
    const f = [pt(s - 0.05, front, y0), pt(s + 0.05, front, y0), pt(s + 0.05, back, y1), pt(s - 0.05, back, y1)];
    solid(bx, TILE, f, f.map((p) => [p[0], p[1] + 0.05, p[2]]), ["foot"]);
  }
  // its dark ridge against the wall
  add("screenBlack", -top + 0.05, top - 0.05, 0.02, 0.26, y1 - 0.02, y1 + 0.22);
  bx.flush(b);
}
