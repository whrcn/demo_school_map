// The porch on the east side (111, 109): a stone platform at the ground floor's level, four round columns,
// a beam on each open face with an arch under it, a flat top that is the upper floor's balcony with a
// balustrade round its three open sides, and five steps down to the east. 111 shows it yellow with a pale
// stone platform; 109, before the painting, grey.
import { Boxes } from "../../kit/plan.js";
import { FLOOR, FOOT, EAST, PORCH, cylinder, plate, plateU } from "./common.js";

const WALL = "claddingYellow", STONE = "stoneWarm";

/** The outline (along, y) of a beam from a to b over two columns at a + c and b - c, with an arch under it. */
function arched(a, bb, c, spring, rise, top) {
  const pts = [[a, top], [a, spring - 0.1], [a + c + PORCH.colR, spring - 0.1]];
  const l = bb - a - 2 * (c + PORCH.colR);
  for (let k = 0; k <= 12; k++) {
    const t = k / 12, x = a + c + PORCH.colR + l * t;
    pts.push([x, spring + rise * Math.sin(Math.PI * t)]);
  }
  pts.push([bb - c - PORCH.colR, spring - 0.1], [bb, spring - 0.1], [bb, top]);
  return pts;
}

export function porch(b) {
  const bx = new Boxes();
  const { u1, w0, w1, colR, colTop, beamTop, slabTop, rail, step, tread } = PORCH;
  const u0 = EAST;
  // the platform, and the steps down to the east
  bx.box(STONE, u0 - 0.1, u1, FOOT - 0.1, FLOOR, w0, w1);
  const n = Math.round(FLOOR / step);
  for (let k = 1; k < n; k++) bx.box(STONE, u1 - 0.1, u1 + k * tread, FOOT - 0.1, FLOOR - k * (FLOOR / n), w0 + 0.1, w1 - 0.1);
  // the columns, one at each corner, on square bases
  const cu = [u0 + 0.35, u1 - 0.3], cw = [w0 + 0.3, w1 - 0.3];
  for (const u of cu) for (const w of cw) {
    bx.box(WALL, u - 0.25, u + 0.25, FLOOR - 0.05, FLOOR + 0.15, w - 0.25, w + 0.25);
    cylinder(b, WALL, u, w, colR, FLOOR + 0.15, colTop - 0.15, 14);
    bx.box(WALL, u - 0.25, u + 0.25, colTop - 0.15, colTop, w - 0.25, w + 0.25);
  }
  // the beams with their arches: on the south and north faces (along u) and the east face (along w)
  for (const w of [w0, w1 - 0.3]) plate(b, WALL, arched(u0 - 0.05, u1, 0.35 - 0.05, colTop, 0.45, beamTop), w, w + 0.3);
  plateU(b, WALL, arched(w0, w1, 0.3, colTop, 0.45, beamTop), u1 - 0.3, u1);
  // the balcony's floor, a little proud all round
  bx.box(WALL, u0 - 0.05, u1 + 0.08, beamTop, slabTop, w0 - 0.08, w1 + 0.08);
  // the balustrade: posts at the corners and the middles, top and bottom rails, balusters between
  const r0 = slabTop, r1 = slabTop + rail;
  const runs = [
    { a: [u0, w1], b: [u1, w1] }, { a: [u1, w1], b: [u1, w0] }, { a: [u1, w0], b: [u0, w0] },
  ];
  for (const { a, b: e } of runs) {
    const inU = a[1] === e[1];
    const lo = inU ? Math.min(a[0], e[0]) : Math.min(a[1], e[1]), hi = inU ? Math.max(a[0], e[0]) : Math.max(a[1], e[1]);
    const fix = inU ? a[1] + (a[1] === w1 ? -0.1 : 0.1) : a[0] - 0.1;
    const put = (m, s0, s1, y0, y1, h) => inU ? bx.box(m, s0, s1, y0, y1, fix - h, fix + h) : bx.box(m, fix - h, fix + h, y0, y1, s0, s1);
    put(WALL, lo, hi, r1 - 0.1, r1, 0.12);
    put(WALL, lo, hi, r0, r0 + 0.12, 0.1);
    const posts = [lo + 0.12, (lo + hi) / 2, hi - 0.12];
    for (const p of posts) put(WALL, p - 0.12, p + 0.12, r0, r1 - 0.1, 0.12);
    const k = Math.floor((hi - lo - 0.3) / 0.16);
    for (let j = 1; j < k; j++) {
      const p = lo + 0.15 + ((hi - lo - 0.3) * j) / k;
      if (posts.some((q) => Math.abs(q - p) < 0.17)) continue;
      put(WALL, p - 0.035, p + 0.035, r0 + 0.12, r1 - 0.1, 0.035);
    }
  }
  bx.flush(b);
}
