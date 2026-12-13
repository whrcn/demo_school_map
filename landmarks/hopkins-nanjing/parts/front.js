// The east front on the outline's east side, before the tower's foot (93): from the south-east corner a plain wall
// of pale stone (the name is written on it in gold, top to bottom; no words are drawn), then a screen of glass in a
// white frame, both five storeys, the screen standing 1.6 m before the tower's red face. Along the screen's foot a
// glass canopy over the entrance (93: a long canopy in a white edge standing out over the paving).
import { Boxes, FRONT, LFL, LOW_PARAPET, STONE, TOWER, E, FOOT, facesOf, fbox, openWall, box } from "./common.js";

const PALE = "claddingPale", CURTAIN = "glassGreen", FRAME = "paint";

export function front(b) {
  const x = new Boxes();
  // the east face of the stone block and the stone wall on before the tower, as one face from b 6.4 to the corner
  const W = { a0: TOWER.a1, a1: E, b0: FRONT.stone[0], b1: FRONT.stone[1] }, f = facesOf(W).east;
  openWall(x, f, PALE, 0, f.len, FOOT, LOW_PARAPET, -0.45, 0, []);
  fbox(x, f, PALE, -0.05, f.len + 0.05, -0.6, 0.05, LOW_PARAPET, LOW_PARAPET + 0.15);
  // the wall's part before the tower: a slab back to the tower's face, its north end plain
  box(x, PALE, TOWER.a1 + 0.02, E - 0.45, W.b0, STONE.b0, FOOT, LOW_PARAPET);
  box(x, "roofPale", TOWER.a1 + 0.02, E - 0.65, W.b0 + 0.02, STONE.b0 - 0.02, LOW_PARAPET, LOW_PARAPET + 0.1);
  // the glass screen: glass on the outline's line in a grid of white mullions, a deep white frame round it
  const s = { a0: TOWER.a1, a1: E, b0: FRONT.screen[0], b1: FRONT.screen[1] }, g = facesOf(s).east, L = g.len;
  const top = LOW_PARAPET;
  fbox(x, g, CURTAIN, 0.5, L + 0.02, -0.22, -0.1, 0.0, top - 0.6);
  const n = Math.round((L - 0.5) / 1.75);
  for (let i = 0; i <= n; i++) {
    const u = 0.5 + ((L - 0.5) * i) / n;
    fbox(x, g, FRAME, u - 0.05, u + 0.05, -0.1, 0.02, 0.0, top - 0.6);
  }
  for (let k = 1; k < 6; k++) fbox(x, g, FRAME, 0.5, L, -0.1, 0.0, LFL[k] - 0.05, LFL[k] + 0.05);
  // the frame: a deep head across the top back to the tower, a post at the north end
  const back = TOWER.a1 + 0.03 - E;
  fbox(x, g, FRAME, 0, L, back, 0.12, top - 0.6, top);
  fbox(x, g, FRAME, 0, 0.5, back, 0.12, 0.0, top - 0.6);
  // the canopy at the screen's foot: glass on a white edge, 3.0 m out
  fbox(x, g, FRAME, 1.5, L - 1.0, 0.12, 3.0, 4.2, 4.5);
  fbox(x, g, CURTAIN, 1.6, L - 1.1, 0.2, 2.9, 4.5, 4.56);
  for (const u of [2.0, L / 2, L - 1.5]) fbox(x, g, FRAME, u - 0.08, u + 0.08, 2.75, 2.9, 0, 4.2);
  // a step of pale stone along the screen's foot
  fbox(x, g, PALE, 0.5, L, 0.0, 1.2, FOOT, 0.15);
  x.flush(b);
}
