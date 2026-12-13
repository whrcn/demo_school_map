// The roofs (7, 5, 6, 105): one low hipped roof of pale grey metal over the main block, its ridge north to
// south, and the south wing's own hipped roof running into it; the eaves stand out about 0.7 m, with a white
// soffit and a grey gutter along their edge; grey downpipes. The canted dormer over the porch (5, 6), its
// three faces glazed, of white boards; two box dormers on the west slope (105, 2011); three brick chimneys
// with stone caps (7: a tall one over the west slope, two short ones nearer the ridge).
import { Boxes, pitchedRoof } from "../../kit/plan.js";
import { DEPTH, DOOR_S, EAVE, FOOT, LEN, OVER, P0, P1, PD, PITCH, WALLS, faceOf, pieces, plateOn, reach } from "./common.js";

const ROOF = "roofPale", SOFFIT = "paint", GUTTER = "screenSilver", BRICK = "brickGreyLight", CAP = "smooth", RED = "paintRed", GLASS = "glass";
/** The roof's edge stands over the gutter's line, a little above the soffit. */
const EDGE = OVER + 0.04, Y = EAVE + 0.05, TAN = Math.tan(PITCH);
/** The roof's height over the main block at (u, w): the lowest of its four slopes. */
const roofAt = (u, w) => Y + TAN * Math.min(u + EDGE, LEN + EDGE - u, w + DEPTH + EDGE, EDGE - w);

/** A dormer's walls of boards with their windows: faces [p, q, [[s, w], ...]] from y0 to y1, its windows from
 * w0 to w1 high. */
function dormer(b, bx, faces, y0, y1, [wy0, wy1]) {
  for (const [p, q, wins] of faces) {
    const f = faceOf(p, q), open = wins.map(([s, w]) => ({ s, w, y0: wy0, y1: wy1 }));
    for (const c of pieces(f.l, open, y0, y1)) if (c.b - c.a > 1e-4 && c.y1 > c.y0) bx.add(SOFFIT, f.p, f, c.a, c.b, -0.12, 0, c.y0, c.y1);
    for (const o of open) {
      const s0 = o.s - o.w / 2, s1 = o.s + o.w / 2;
      plateOn(b, RED, f, [[s0 - 0.02, wy0 - 0.02], [s1 + 0.02, wy0 - 0.02], [s1 + 0.02, wy1 + 0.02], [s0 - 0.02, wy1 + 0.02]], -0.1, -0.07);
      bx.add(GLASS, f.p, f, s0 + 0.05, s1 - 0.05, -0.09, -0.05, wy0 + 0.05, wy1 - 0.05);
      const lights = Math.max(1, Math.round(o.w / 0.45));
      for (let k = 1; k < lights; k++) { const s = s0 + (o.w * k) / lights; bx.add(RED, f.p, f, s - 0.03, s + 0.03, -0.07, -0.03, wy0 + 0.03, wy1 - 0.03); }
      for (const t of [0.5]) { const y = wy0 + (wy1 - wy0) * t; bx.add(RED, f.p, f, s0 + 0.03, s1 - 0.03, -0.07, -0.04, y - 0.015, y + 0.015); }
      for (const [a, c] of [[s0 - 0.03, s0 + 0.03], [s1 - 0.03, s1 + 0.03]]) bx.add(RED, f.p, f, a, c, -0.07, -0.03, wy0 - 0.02, wy1 + 0.02);
      bx.add(RED, f.p, f, s0 + 0.03, s1 - 0.03, -0.07, -0.03, wy0 - 0.02, wy0 + 0.04);
      bx.add(RED, f.p, f, s0 + 0.03, s1 - 0.03, -0.07, -0.03, wy1 - 0.04, wy1 + 0.02);
    }
  }
}

/** A brick chimney from inside the roof to `top`, with a stone cap and a short brick top over it. */
function chimney(bx, u0, u1, w0, w1, top) {
  bx.box(BRICK, u0, u1, EAVE, top - 0.45, w0, w1);
  bx.box(CAP, u0 - 0.07, u1 + 0.07, top - 0.45, top - 0.32, w0 - 0.07, w1 + 0.07);
  bx.box(BRICK, u0 + 0.05, u1 - 0.05, top - 0.32, top - 0.08, w0 + 0.05, w1 - 0.05);
  bx.box(CAP, u0 - 0.02, u1 + 0.02, top - 0.08, top, w0 - 0.02, w1 + 0.02);
}

export function roofs(b) {
  const bx = new Boxes();
  // the eaves: the soffit under the overhang and the gutter along its edge, round every wall
  for (const f of WALLS) {
    const [a, c] = reach(f, OVER, -OVER), [g0, g1] = reach(f, EDGE, OVER);
    bx.add(SOFFIT, f.p, f, a, c, -0.3, OVER, EAVE - 0.12, EAVE);
    bx.add(GUTTER, f.p, f, g0, g1, OVER - 0.02, EDGE, EAVE - 0.2, EAVE + 0.1);
  }
  // the main roof, and the wing's running into its south slope
  pitchedRoof(bx, ROOF, [[0, -DEPTH], [0, 0], [LEN, 0], [LEN, -DEPTH]], Y, (LEN / 2 + EDGE) * TAN, { over: EDGE });
  pitchedRoof(bx, ROOF, [[P0, -5], [P0, PD], [P1, PD], [P1, -5]], Y, ((P1 - P0) / 2 + EDGE) * TAN, { over: EDGE });

  // the canted dormer over the porch (5, 6): a front of two windows, a narrow window in each canted face
  const wc = -DOOR_S, fu = LEN + 0.4, cu = LEN - 0.05, bu = LEN - 2.9, dTop = EAVE + 1.55;
  dormer(b, bx, [
    [[cu, wc + 1.2], [fu, wc + 0.75], [[0.32, 0.4]]],
    [[fu, wc + 0.75], [fu, wc - 0.75], [[0.75, 1.35]]],
    [[fu, wc - 0.75], [cu, wc - 1.2], [[0.32, 0.4]]],
    [[cu, wc - 1.2], [bu, wc - 1.2], []],
    [[bu, wc + 1.2], [cu, wc + 1.2], []],
  ], EAVE, dTop, [EAVE + 0.3, EAVE + 1.4]);
  pitchedRoof(bx, ROOF, [[bu, wc - 1.2], [bu, wc + 1.2], [fu, wc + 1.2], [fu, wc - 1.2]], dTop + 0.02, 0.45, { over: 0.15 });
  bx.add(SOFFIT, [fu, wc + 1.35], { t: [0, -1], n: [1, 0] }, 0, 2.7, -3.35, 0.15, dTop - 0.08, dTop + 0.01);

  // two box dormers on the west slope (105): a window of two lights each
  for (const c of [-5.0, -10.8]) {
    const f0 = 0.3, f1 = 2.5, top = EAVE + 1.3;
    dormer(b, bx, [
      [[f0, c - 0.8], [f0, c + 0.8], [[0.8, 0.9]]],
      [[f0, c + 0.8], [f1, c + 0.8], []],
      [[f1, c - 0.8], [f0, c - 0.8], []],
    ], EAVE, top, [EAVE + 0.6, EAVE + 1.15]);
    pitchedRoof(bx, ROOF, [[f0, c - 0.8], [f0, c + 0.8], [f1, c + 0.8], [f1, c - 0.8]], top + 0.02, 0.4, { over: 0.12 });
    bx.add(SOFFIT, [f0, c - 0.92], { t: [0, 1], n: [-1, 0] }, 0, 1.84, -2.3, 0.12, top - 0.08, top + 0.01);
  }

  // the chimneys (7)
  chimney(bx, 1.0, 2.1, -3.4, -2.4, roofAt(1.0, -2.9) + 3.4);
  chimney(bx, 5.45, 6.2, -5.4, -4.65, roofAt(5.8, -5.0) + 1.6);
  chimney(bx, 7.6, 8.35, -1.6, -0.85, roofAt(7.6, -1.2) + 2.3);

  // downpipes (5, 7): either side of the porch, at the wing's outer corners, on the west and north walls
  const pipe = (f, s) => bx.add(GUTTER, f.p, f, s - 0.05, s + 0.05, 0.08, 0.18, FOOT + 1.2, EAVE - 0.2);
  const by = Object.fromEntries(WALLS.map((f) => [f.name, f]));
  pipe(by.east, DOOR_S + 2.6); pipe(by.east, 14.4); pipe(by.east, 0.4);
  pipe(by.wingS, 0.25); pipe(by.wingS, 6.05);
  pipe(by.west, 2.9); pipe(by.west, 11.6); pipe(by.north, 0.5); pipe(by.north, 11.15);
  bx.flush(b);
}
