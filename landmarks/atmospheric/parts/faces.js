// The courtyard blocks' outer faces: in each upper storey the windows between short fins, a plain panel at one
// corner and a short plain end at the other; in the base the square piers through both storeys, on the fins'
// rhythm, with two rows of windows between them (panoramas 76, 69, 38, 66).
import { Boxes } from "../../kit/plan.js";
import { BASE_ROWS, BASE_TOP, BLOCKS, CORE, FIN, FIN_OUT, FLOORS, FOOT, HEAD_GAP, OFFSET, PIER, PIER_D, PIER_FACE, RAIL, RAIL_D, SILL, SLAB, SPAN_IN, STOREY, bays, ringAt, wallsOfRing } from "./common.js";
import { M } from "./materials.js";

/** A window from s0 to s1 with its glass `front` out of the wall frame, y0 to y1: the glass a few centimetres
 * proud of the wall behind, a mullion in the middle and a transom at two thirds. */
export function window(x, p, f, s0, s1, front, y0, y1) {
  x.add(M.glass, p, f, s0, s1, front - 0.1, front, y0, y1);
  const m = (s0 + s1) / 2, ty = y0 + (y1 - y0) * 0.68;
  x.add(M.frame, p, f, m - 0.04, m + 0.04, front, front + 0.05, y0, y1);
  x.add(M.frame, p, f, s0, s1, front, front + 0.05, ty - 0.03, ty + 0.03);
}

export function faces(b) {
  const x = new Boxes();
  for (const k of BLOCKS) {
    const walls = wallsOfRing(k.outer);
    walls.forEach((w, i) => {
      const { fins, windows, a, b: bEnd, w: bay } = bays(w.l, k.panel);
      // the upper storeys
      for (const y of FLOORS) {
        const o = OFFSET[y], p = ringAt(k.outer, o)[i], l = w.l - 2 * o;
        for (const [s0, s1] of windows) {
          if (s0 - o < 0.3 || s1 - o > l - 0.3) continue;
          window(x, p, w, s0 - o, s1 - o, -CORE + 0.04, y + SILL, y + STOREY - HEAD_GAP);
          x.add(M.frame, p, w, s0 - o - 0.05, s1 - o + 0.05, RAIL_D - 0.06, RAIL_D, y + RAIL[0], y + RAIL[1]);
        }
        for (const f of fins) x.add(M.wall, p, w, f - o - FIN / 2, f - o + FIN / 2, -CORE - 0.1, -FIN_OUT, y + SLAB, y + STOREY);
        // the plain panel and the plain end, out to the spandrel's face
        x.add(M.wall, p, w, 0, a - o, -CORE - 0.1, -SPAN_IN, y + SLAB, y + STOREY);
        x.add(M.wall, p, w, bEnd - o, l, -CORE - 0.1, -SPAN_IN, y + SLAB, y + STOREY);
      }
      // the base: corner piers, then piers on the fins' rhythm along the whole face
      const p = ringAt(k.outer, PIER_FACE)[i], l = w.l - 2 * PIER_FACE;
      const at = [PIER / 2];
      for (let j = -20; j <= 40; j++) {
        const s = a + j * bay - PIER_FACE;
        if (s > PIER + 0.5 && s < l - PIER - 0.5) at.push(s);
      }
      at.push(l - PIER / 2);
      for (const s of at) x.add(M.wall, p, w, s - PIER / 2, s + PIER / 2, -PIER_D - 0.05, 0, FOOT - 0.1, BASE_TOP + 0.1);
      for (let j = 0; j + 1 < at.length; j++) {
        const s0 = at[j] + PIER / 2, s1 = at[j + 1] - PIER / 2;
        for (const [y0, y1] of BASE_ROWS) window(x, p, w, s0, s1, -PIER_D + 0.04, y0, y1);
      }
    });
  }
  x.flush(b);
}
