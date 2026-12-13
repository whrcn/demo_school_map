// A (逸夫馆Ⅰ区): the low block at the tower's south-west foot. 201 and 202 show only its north-east corner, over
// bushes: a blank pale wall to a flat top about a sixth of the tower's height, a window low down. Drawn: one storey
// and a high parapet, 6.0 m, windows 2.0 m square every 6 m along each wall in the ground storey (by rule; no
// photograph shows its other walls), the flat roof inside the parapet. Its north side stands against the tower.
import { A, A_ROOF, A_TOP, Boxes, FOOT, glazing, inset, orient, prism, punched, wall } from "./common.js";

export function annex(b) {
  const x = new Boxes();
  for (let k = 0; k < A.length; k++) {
    const w = wall(A[k], A[(k + 1) % A.length]);
    const holes = [];
    // A0 to A1 is the wall against the tower: plain
    if (k !== 0) {
      const n = Math.floor((w.l - 1.0) / 6.0), s0 = (w.l - n * 6.0) / 2;
      for (let i = 0; i < n; i++) holes.push([s0 + i * 6.0 + 2.0, s0 + i * 6.0 + 4.0, 0.9, 2.9]);
    }
    punched(x, w, { d0: -0.7, y0: FOOT, y1: A_TOP, holes });
    for (const h of holes) glazing(x, w, h, -0.25, { lights: 2, transom: 0.7 });
  }
  x.flush(b);
  prism(b, inset(orient(A), 0.6), FOOT, A_ROOF, "paint");
  prism(b, inset(orient(A), 0.5), A_ROOF, A_ROOF + 0.12, "roofGrey");
}
