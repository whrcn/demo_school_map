// The entrance in the middle of the west front (168, 101): a white stone porch of two broad piers and a lintel,
// a small hipped roof of dark tiles on it with a pale ridge, and a tall double door in dark red with glass in
// its leaves. The plaque on the left pier is not drawn.
import { Boxes } from "../../kit/plan.js";
import { AXIS, FOOT, PORCH as P, RING, T, at } from "./common.js";
import { solid, up } from "./shapes.js";

const WHITE = "paint", RED = "paintRed", TILE = "roofDark";

export function entrance(b) {
  const bx = new Boxes(), west = { t: T, n: [-T[1], T[0]] };
  /** A box on the west front: s from the door's axis, d out of the wall. */
  const add = (m, s0, s1, d0, d1, y0, y1) => bx.add(m, RING[0], west, AXIS + s0, AXIS + s1, d0, d1, y0, y1);
  const inner = P.half - P.pier;
  for (const side of [-1, 1]) {
    const pier = side < 0 ? [-P.half, -inner] : [inner, P.half];
    add(WHITE, pier[0] - 0.04, pier[1] + 0.04, -0.05, P.out + 0.04, FOOT - 0.05, P.plinth);
    add(WHITE, pier[0], pier[1], -0.05, P.out, P.plinth, P.lintel + 0.02);
    // the white wall between the pier and the door, set back from the pier's face
    const jamb = side < 0 ? [-inner - 0.02, -P.door] : [P.door, inner + 0.02];
    add(WHITE, jamb[0], jamb[1], -0.05, 0.45, FOOT - 0.05, P.lintel + 0.02);
    // one leaf of the door: a solid foot, a frame round the glass
    const leaf = side < 0 ? [-P.door, 0] : [0, P.door];
    add(RED, leaf[0], leaf[1], 0.02, 0.1, P.step - 0.02, 1.3);
    add(RED, leaf[0], leaf[0] + 0.12, 0.02, 0.1, 1.3, 2.85);
    add(RED, leaf[1] - 0.12, leaf[1], 0.02, 0.1, 1.3, 2.85);
    add(RED, leaf[0] + 0.12, leaf[1] - 0.12, 0.02, 0.1, 2.7, 2.85);
    add("glass", leaf[0] + 0.1, leaf[1] - 0.1, 0.03, 0.06, 1.28, 2.72);
  }
  add(WHITE, -P.half, P.half, -0.05, P.out, P.lintel, P.top);
  add(WHITE, -P.door - 0.02, P.door + 0.02, -0.05, 0.45, P.doorTop, P.lintel + 0.02);
  // the solid red panel over the two leaves
  add(RED, -P.door - 0.01, P.door + 0.01, 0.02, 0.1, 2.85, P.doorTop + 0.02);
  // the landing between the piers and one step before it
  add("concrete", -inner - 0.06, inner + 0.06, 0.01, P.out + 0.35, FOOT - 0.1, P.step);
  add("concrete", -inner - 0.35, inner + 0.35, P.out + 0.06, P.out + 0.65, FOOT, P.step / 2);

  // the small roof: a thin slab on the lintel, a slope to the front and one to each side, a flat top at the wall
  const pt = (s, d, y) => at(AXIS + s, -d, y);
  const eave = P.half + 0.12, front = P.out + 0.25, y0 = P.top + 0.03, top = 2.3, back = 0.3, y1 = P.top + 0.67;
  const rect = (s, d0, d1, y) => [pt(-s, d0, y), pt(s, d0, y), pt(s, d1, y), pt(-s, d1, y)];
  solid(bx, TILE, rect(eave, -0.02, front, P.top - 0.05), rect(eave, -0.02, front, y0));
  up(bx, TILE, [pt(-eave, front, y0), pt(eave, front, y0), pt(top, back, y1), pt(-top, back, y1)]);
  for (const side of [-1, 1]) up(bx, TILE, [pt(side * eave, front, y0), pt(side * eave, -0.02, y0), pt(side * top, -0.02, y1), pt(side * top, back, y1)]);
  up(bx, TILE, rect(top, -0.02, back, y1));
  // rows of round tiles down its front
  for (let s = -top + 0.15; s < top; s += 0.3) {
    const f = [pt(s - 0.05, front, y0), pt(s + 0.05, front, y0), pt(s + 0.05, back, y1), pt(s - 0.05, back, y1)];
    solid(bx, TILE, f, f.map((p) => [p[0], p[1] + 0.05, p[2]]), ["foot"]);
  }
  // its pale ridge against the wall, and a small dark knob before each end of it
  add("stoneWarm", -top + 0.05, top - 0.05, 0.02, 0.26, y1 - 0.02, y1 + 0.3);
  for (const side of [-1, 1]) add("screenBlack", side * 1.9 - 0.1, side * 1.9 + 0.1, 0.27, 0.43, y1 + 0.02, y1 + 0.24);
  bx.flush(b);
}
