// The two low entrance halls: F in the east building's court, whose glazed front faces west (panorama 46,
// bearings 60 and 90), and the hall on the east face of the south wing's west block (panorama 34, bearings 232
// and 270). Each: two storeys of glass behind square brick piers that stand forward, a deep band over them, a
// glazed row, a roof terrace behind a glass railing; sky over them. The hall's faces against the wings are not drawn.
import { Boxes, inset, prism, wallsOf } from "../../kit/plan.js";
import { B_HALL, C, CORE, F, FOOT, HALL, SKIN, STOREY } from "./common.js";
import { ends, face } from "./facade.js";

/** A glazed hall face on wall W from s = a to b: piers about every `bay` metres. */
function hallFace(bx, W, { ext0 = 0, ext1 = 0, bay = 6.5, a = 0, b = W.l } = {}) {
  const brick = (s0, s1, d0, d1, y0, y1) => bx.add("brickTaupe", W.p, W, s0, s1, d0, d1, y0, y1);
  const lo = a === 0 ? -ext0 : a, hi = b === W.l ? W.l + ext1 : b;
  brick(lo, hi, -SKIN, 0, FOOT, 0.05);
  brick(lo, hi, -SKIN, 1.3, HALL.glass, HALL.band);
  brick(lo, hi, -SKIN, 0, HALL.row, HALL.top);
  // the terrace's glass railing, set in from the face, and its dark rail
  bx.add("glassPale", W.p, W, lo, hi, -0.4, -0.35, HALL.top, HALL.top + 1.05);
  bx.add("screenGrey", W.p, W, lo, hi, -0.42, -0.33, HALL.top + 1.05, HALL.top + 1.12);
  const n = Math.max(1, Math.round((b - a) / bay));
  for (let j = 0; j <= n; j++) {
    const s = a + ((b - a) * j) / n, p0 = Math.max(lo, s - 0.5), p1 = Math.min(hi, s + 0.5);
    brick(p0, p1, -SKIN, 1.2, 0.05, HALL.glass);
    brick(p0, p1, -SKIN, 0, HALL.band, HALL.row);
    if (j === n) continue;
    // the glass of the bay, its mullions and transoms (dark grey)
    const s0 = Math.max(a, s + 0.5), s1 = Math.min(b, a + ((b - a) * (j + 1)) / n - 0.5);
    face(bx, "glass", W, s0, s1, -0.3, 0.05, HALL.glass);
    face(bx, "glass", W, s0, s1, -0.3, HALL.band, HALL.row);
    const m = Math.max(1, Math.round((s1 - s0) / 1.4));
    for (let i = 1; i < m; i++) {
      const x = s0 + ((s1 - s0) * i) / m;
      bx.add("screenGrey", W.p, W, x - 0.04, x + 0.04, -0.3, -0.22, 0.05, HALL.glass);
      bx.add("screenGrey", W.p, W, x - 0.04, x + 0.04, -0.3, -0.22, HALL.band, HALL.row);
    }
    for (const y of [2.9, STOREY, STOREY + 2.2]) bx.add("screenGrey", W.p, W, s0, s1, -0.3, -0.21, y - 0.05, y + 0.05);
  }
}

function hall(b, bx, plan, drawn) {
  const walls = wallsOf(plan);
  for (const [k, o = {}] of drawn) hallFace(bx, walls[k], { ...ends(walls, k), ...o });
  prism(b, inset(plan, CORE), FOOT + 0.1, HALL.top - 0.3, "void");
  prism(b, inset(plan, SKIN - 0.02), HALL.top - 0.45, HALL.top - 0.2, "roofGrey");
}

/** Where wall W reaches x. */
const sAt = (W, x) => (x - W.p[0]) / W.t[0];

export function halls(b) {
  const bx = new Boxes();
  // F: its west face (the entrance) and its east face on the court; the north and south lie against the wings
  hall(b, bx, F, [[0], [2]]);
  // B's hall: its east face (the entrance), its north face, and its south face east of wing C
  const S = wallsOf(B_HALL)[0];
  hall(b, bx, B_HALL, [[1], [2, { ext1: 0 }], [0, { a: sAt(S, C[3][0]), b: S.l }]]);
  bx.flush(b);
}
