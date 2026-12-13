// The glass shaft the pale blocks stand on (228): its dark blue-grey glass shows in the strip between the corner
// block and the middle block on each face, a pale grey-blue spandrel at each floor and thin grey mullions; over the
// blocks' tops it goes on up through the 25th storey, four pale piers on the north face (228), and ends under a
// pale cornice. The other faces' strips and piers follow the north face's rule.
import { BLOCK_TOP, Boxes, CORE, CORNER, CORNICE, FACES, FL, FOOT, R, box, fbox } from "./common.js";

const GLASS = "glass", SPAN = "screenGrey", MULL = "screenGrey", PALE = "claddingPale";

/** Mullions every about 1.4 m and a spandrel at each floor on the shaft's face (d = -R) from u0 to u1, y0 to y1. */
function curtain(x, f, u0, u1, y0, y1) {
  const n = Math.max(1, Math.round((u1 - u0) / 1.4));
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n;
    fbox(x, f, MULL, u - 0.05, u + 0.05, -R - 0.05, -R + 0.1, y0, y1);
  }
  for (let k = 1; k < FL.length; k++) {
    const y = FL[k];
    if (y - 0.15 < y0 || y + 0.3 > y1) continue;
    fbox(x, f, SPAN, u0 - 0.06, u1 + 0.06, -R - 0.05, -R + 0.05, y - 0.15, y + 0.3);
  }
}

export function shaft(b) {
  const x = new Boxes();
  box(x, GLASS, -CORE.a, CORE.a, -CORE.b, CORE.b, FOOT - 0.1, CORNICE[0] + 0.3);
  for (const f of Object.values(FACES)) {
    const L = f.len, m0 = L / 2 - f.mid / 2, m1 = L / 2 + f.mid / 2;
    // the strips between the corner blocks and the middle block
    curtain(x, f, CORNER, m0, FOOT - 0.05, BLOCK_TOP - 0.1);
    curtain(x, f, m1, L - CORNER, FOOT - 0.05, BLOCK_TOP - 0.1);
    // over the blocks, the 25th storey: glass between pale piers, at the middle ±3.5 m and 5.2 m in from each end
    const e0 = R, e1 = L - R, y0 = BLOCK_TOP - 0.2, y1 = CORNICE[0] + 0.05;
    curtain(x, f, e0 + 0.3, e1 - 0.3, y0, CORNICE[0] - 0.1);
    for (const c of [L / 2 - 3.5, L / 2 + 3.5, e0 + 5.2, e1 - 5.2]) fbox(x, f, PALE, c - 0.55, c + 0.55, -R - 0.1, -R + 0.3, y0 - 0.1, y1);
  }
  // the cornice
  box(x, PALE, -CORE.a - 0.5, CORE.a + 0.5, -CORE.b - 0.5, CORE.b + 0.5, CORNICE[0], CORNICE[1]);
  box(x, PALE, -CORE.a - 0.2, CORE.a + 0.2, -CORE.b - 0.2, CORE.b + 0.2, CORNICE[0] - 0.35, CORNICE[0] + 0.05);
  x.flush(b);
}
