// C's low part (逸夫馆Ⅲ区 but its hall): the entrance block, the link west of it and the two wings, two storeys and a
// parapet, 10 m. Only the entrance block's east front is seen (204, 205; entrance.js); every other wall here is drawn
// by its rule: groups of four windows 5.3 m wide, 1.6 m apart, in the upper storey (205), and the same in the ground
// storey (assumed: no photograph shows a ground storey with windows). The flat roof inside the parapet.
import { Boxes, C, FOOT, LOW_ROOF, LOW_TOP, glazing, inset, orient, prism, punched, wall } from "./common.js";

/** The low part's outline: C's ring with the hall's corner (C1 to C3) cut off along the hall's south and west
 * walls (hall.js). */
export const LOW = (() => {
  const [C0, , , , C4, ...rest] = C;
  return [C0, [-5.2, -56.5], C4, ...rest];
})();

/** The window groups along a wall of length l (205: 5.3 m groups with 1.6 m between them), centred on it. */
export function groups(l, rows, w = 5.3, gap = 1.6) {
  const n = Math.max(0, Math.floor((l - gap) / (w + gap)));
  const s0 = (l - (n * w + (n - 1) * gap)) / 2, out = [];
  for (let i = 0; i < n; i++) for (const [y0, y1] of rows) out.push([s0 + i * (w + gap), s0 + i * (w + gap) + w, y0, y1]);
  return out;
}
/** The rows: the upper storey's (205: 5.8 to 7.7 m) and the ground storey's (assumed). */
export const ROWS = [[1.0, 3.0], [5.8, 7.7]];

export function wings(b) {
  const x = new Boxes();
  // the walls, LOW[k] to LOW[k + 1]: plain where another block stands against them (the hall: 0 and 1; the tower:
  // 9 and 10); the entrance front (11) is entrance.js's
  for (let k = 0; k < LOW.length; k++) {
    if (k === LOW.length - 1) continue;
    const w = wall(LOW[k], LOW[(k + 1) % LOW.length]);
    const plain = k <= 1 || k === 9 || k === 10;
    const holes = plain ? [] : groups(w.l, ROWS);
    punched(x, w, { d0: -0.7, y0: FOOT, y1: LOW_TOP, holes });
    for (const h of holes) glazing(x, w, h, -0.25, { lights: 4, transom: 0.7 });
  }
  x.flush(b);
  // the solid behind (set back 3.8 m from the entrance front, for the porch) and the roof
  const core = LOW.map((p, k) => (k === 0 || k === LOW.length - 1 ? [p[0] - 3.2, p[1]] : p));
  prism(b, inset(orient(core), 0.6), FOOT, LOW_ROOF, "paint");
  prism(b, inset(orient(LOW), 0.5), LOW_ROOF, LOW_ROOF + 0.12, "roofGrey");
}
