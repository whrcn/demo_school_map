// The walls: pale yellow render (1, 22, 29) round every block from FOOT to its top, cut round the openings.
// A round-headed opening is cut square to a little over its crown and the corners over its arc filled back;
// a gable or a raking top is a flat triangle on the wall. The round corner of the room on the wing is drawn
// as six short walls.
import { Boxes } from "../../kit/plan.js";
import { FACES, ROUND, SKIN, isArched, openingShape, plateOn, springOf, RENDER as WALL } from "./common.js";


/** How far over its crown a round-headed opening is cut square, the arc's corners filled back. */
const PAD = 0.1;
const topOf = (o) => (isArched(o) ? o.y1 + PAD : o.y1);

/** A wall cut into bands at the openings' sills and heads; in each band, the piers between the openings that
 * cross it: [{ a, b, y0, y1 }]. */
function pieces(l, openings, y0, y1) {
  const levels = [...new Set([y0, y1, ...openings.flatMap((o) => [o.y0, topOf(o)])])].filter((y) => y >= y0 && y <= y1).sort((p, q) => p - q);
  const out = [];
  for (let k = 0; k + 1 < levels.length; k++) {
    const [ya, yb] = [levels[k], levels[k + 1]], m = (ya + yb) / 2;
    let a = 0;
    for (const o of openings.filter((o) => o.y0 < m && topOf(o) > m).sort((p, q) => p.s - q.s)) {
      out.push({ a, b: o.s - o.w / 2, y0: ya, y1: yb });
      a = o.s + o.w / 2;
    }
    out.push({ a, b: l, y0: ya, y1: yb });
  }
  return out;
}

export function walls(b) {
  const bx = new Boxes();
  for (const f of [...FACES, ...ROUND]) {
    for (const p of pieces(f.l, f.open, f.y0, f.y1)) if (p.b - p.a > 1e-4 && p.y1 > p.y0) bx.add(WALL, f.p, f, p.a, p.b, -SKIN, 0, p.y0, p.y1);
    // the corners over each round head
    for (const o of f.open.filter(isArched)) {
      const r = o.w / 2, sp = springOf(o), s0 = o.s - r, s1 = o.s + r, top = topOf(o), n = 14, pts = [[s0, sp], [s0, top], [s1, top], [s1, sp]];
      for (let k = 1; k < n; k++) { const a = (Math.PI * k) / n; pts.push([o.s + r * Math.cos(a), sp + r * Math.sin(a)]); }
      plateOn(b, WALL, f, pts, -SKIN, 0);
    }
    // a gable over the wall's top (with the narrow window high in the gabled block's end), or a raking top
    const high = f.open.filter((o) => o.y0 >= f.y1);
    if (f.gable) {
      const [a, c] = f.gableSpan ?? [0, f.l];
      plateOn(b, WALL, f, [[a, f.y1], [c, f.y1], [(a + c) / 2, f.gable]], -SKIN, 0, high.map((o) => openingShape(o)));
    }
    if (f.gablePts) plateOn(b, WALL, f, f.gablePts, -SKIN, 0);
    if (f.rake) plateOn(b, WALL, f, [[0, f.y1], [f.l, f.y1], [f.l, f.rake]], -SKIN, 0);
  }
  bx.flush(b);
}
