// The new building's south range, five storeys (93): the stone block under the tower's south face and the wing
// with the roof terrace west of it, to the outline's step at A8. Their south faces are pale stone at the west end of
// each and glass in thin mullions over pale stone spandrels east of it (93, read back through its camera: the
// stone block's glass from a 48.3, the wing's from a 26.6). The wing's north face, on the courtyard, is glass
// (50, at the right). Its west end, over the old south range, is not seen: plain stone.
import { Boxes, LFL, LOW, LOW_PARAPET, STONE, TERRACE, FOOT, box, facesOf, fbox, openWall } from "./common.js";

const PALE = "claddingPale", CURTAIN = "glassGreen", FRAME = "paint", DECK = "terracotta", ROOFM = "roofPale";
const WALL = -0.45;

/** Glass in thin mullions from u0 to u1 over storeys 1 to 5, a pale stone spandrel at each floor; the pale wall
 * pieces round it are drawn by the caller (the opening runs from the ground storey's head to the top storey's). */
function curtain(x, f, u0, u1, holes) {
  const y0 = LFL[0] + 0.6, y1 = LOW - 0.3;
  holes.push([u0, u1, y0, y1]);
  fbox(x, f, CURTAIN, u0 - 0.05, u1 + 0.05, -0.4, -0.3, y0 - 0.05, y1 + 0.05);
  for (let k = 1; k < 5; k++) fbox(x, f, PALE, u0, u1, -0.42, -0.02, LFL[k] - 0.35, LFL[k] + 0.45);
  const n = Math.max(1, Math.round((u1 - u0) / 1.6));
  for (let i = 1; i < n; i++) {
    const u = u0 + ((u1 - u0) * i) / n;
    fbox(x, f, FRAME, u - 0.05, u + 0.05, -0.3, -0.14, y0, y1);
  }
}

/** A block's walls: pale stone from the foot to the parapet, with the curtain openings given. */
function walls(x, f, glassRuns) {
  const holes = [];
  for (const [u0, u1] of glassRuns) curtain(x, f, u0, u1, holes);
  openWall(x, f, PALE, 0, f.len, FOOT, LOW_PARAPET, WALL, 0, holes);
  fbox(x, f, PALE, -0.05, f.len + 0.05, -0.6, 0.05, LOW_PARAPET, LOW_PARAPET + 0.15);
}

export function south(b) {
  const x = new Boxes();
  const Sf = facesOf(STONE), Tf = facesOf(TERRACE);
  // the stone block: its south face (glass from a 48.3 to the corner's pale strip); its east face is the stone
  // wall of the east front (front.js)
  walls(x, Sf.south, [[48.3 - STONE.a0, Sf.south.len - 0.9]]);
  box(x, PALE, STONE.a0 + 0.2, STONE.a1 - 0.2, STONE.b0, STONE.b1 + WALL, FOOT, LOW - 0.25);
  box(x, ROOFM, STONE.a0 + 0.3, STONE.a1 - 0.3, STONE.b0 + 0.05, STONE.b1 + WALL - 0.02, LOW - 0.25, LOW);
  // the wing: its south face (glass from a 26.6 to its east end), its north face (glass but for pale ends), its
  // west end plain; the roof's deck of red boards
  walls(x, Tf.south, [[26.6 - TERRACE.a0, Tf.south.len - 0.6]]);
  walls(x, Tf.north, [[2.5, Tf.north.len - 2.0]]);
  walls(x, Tf.west, []);
  const i = -WALL;
  box(x, PALE, TERRACE.a0 + i, TERRACE.a1, TERRACE.b0 + i, TERRACE.b1 - i, FOOT, LOW - 0.25);
  box(x, ROOFM, TERRACE.a0 + i + 0.02, TERRACE.a1 + 0.12, TERRACE.b0 + i + 0.02, TERRACE.b1 - i - 0.02, LOW - 0.25, LOW);
  box(x, DECK, TERRACE.a0 + i + 0.3, TERRACE.a1 - 0.3, TERRACE.b0 + i + 0.3, TERRACE.b1 - i - 0.3, LOW, LOW + 0.12);
  // the low red walls across the deck (93: two runs of red walls and seats along its middle)
  for (const a of [21.0, 30.0]) box(x, DECK, a, a + 5.5, 14.0, 14.5, LOW + 0.12, LOW + 0.95);
  x.flush(b);
}
