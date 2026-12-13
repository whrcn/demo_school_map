// The top: the flat roof inside the parapets; the dark crown over the south face's middle, its faces leaning out
// (158, 160, 161); the small dark caps over the four loggia columns (160: over both ends of the south face; the
// north face's by the same rule); the glazed top of the core with its flared dark rim (163, 161).
import {
  A, Boxes, CAP, CORE, CORE_PARAPET, CORE_ROOF, CROWN, LANTERN, LANTERN_RIM, LONG, PARAPET, ROOF, TOWER, box, solid,
} from "./common.js";

const DARK = "roofDark", METAL = "screenSilver";

/** A solid from a0 to a1 whose b runs from [b0, b1] at y0 to [b0 - lean, b1 + lean] at y1 (leaning out on the
 * long faces), its ends upright, or leaning out by `endLean` too. */
function leaning(x, m, a0, a1, b0, b1, y0, y1, lean, endLean = 0) {
  solid(x, m, [
    [a0, y0, b0], [a1, y0, b0], [a1, y0, b1], [a0, y0, b1],
    [a0 - endLean, y1, b0 - lean], [a1 + endLean, y1, b0 - lean], [a1 + endLean, y1, b1 + lean], [a0 - endLean, y1, b1 + lean],
  ]);
}

export function top(b) {
  const x = new Boxes();
  const T = TOWER;
  // the flat roof inside the parapets
  box(x, "roofGrey", T.a0 + 0.3, T.a1 - 0.3, T.b0 + 0.3, T.b1 - 0.3, ROOF - 0.22, ROOF + 0.15);
  // the crown, standing out over the top storey's head, and the grid of its panels' joints on its long faces
  const { u0, u1, y0, y1, out, lean, panel, rows } = CROWN;
  const c0 = T.b0 - out, c1 = T.b1 + out, a0 = -A + u0, a1 = -A + u1;
  leaning(x, DARK, a0, a1, c0, c1, y0, y1, lean);
  box(x, "roofGrey", a0 + 0.4, a1 - 0.4, c0 + 0.3 - lean, c1 - 0.3 + lean, y1 - 0.25, y1 + 0.08);
  const at = (y) => lean * (y - y0) / (y1 - y0);
  for (const [face, sgn] of [[c1, 1], [c0, -1]]) {
    const j0 = face + sgn * 0.0, j1 = face + sgn * 0.05;
    for (let r = 1; r < rows; r++) {
      const y = y0 + ((y1 - y0) * r) / rows, d = at(y);
      box(x, METAL, a0 + 0.02, a1 - 0.02, Math.min(j0, j1) + sgn * d - 0.04, Math.max(j0, j1) + sgn * d, y - 0.04, y + 0.04);
    }
    const n = Math.round((a1 - a0) / panel);
    for (let k = 1; k < n; k++) {
      const a = a0 + ((a1 - a0) * k) / n, e = 0.04;
      const lo = (y) => face + sgn * (at(y) - 0.04), hi = (y) => face + sgn * (at(y) + 0.05);
      const B0 = (y) => Math.min(lo(y), hi(y)), B1 = (y) => Math.max(lo(y), hi(y));
      solid(x, METAL, [[a - e, y0 + 0.05, B0(y0)], [a + e, y0 + 0.05, B0(y0)], [a + e, y0 + 0.05, B1(y0)], [a - e, y0 + 0.05, B1(y0)],
        [a - e, y1 - 0.05, B0(y1)], [a + e, y1 - 0.05, B0(y1)], [a + e, y1 - 0.05, B1(y1)], [a - e, y1 - 0.05, B1(y1)]]);
    }
  }
  // the caps over the loggia columns, a pier's width beyond each loggia
  for (const [kind, s0, s1] of LONG) {
    if (kind !== "loggia") continue;
    const a0 = -A + s0 - 0.5, a1 = -A + s1 + 0.5;
    leaning(x, DARK, a0, a1, T.b1 - CAP.deep, T.b1 - 0.1, PARAPET - 0.3, CAP.y1, 0.3);
    leaning(x, DARK, a0, a1, T.b0 + 0.1, T.b0 + CAP.deep, PARAPET - 0.3, CAP.y1, 0.3);
  }
  // the core's glazed top: glass behind white corner piers and dark mullions, a flared dark rim, a flat roof
  const C = CORE, i = 0.5, [g0, g1] = LANTERN;
  box(x, "paint", C.a0 + 0.8, C.a1 - 0.8, C.b0 + 0.8, C.b1 - 0.8, CORE_ROOF, g1 - 0.4);
  box(x, "glass", C.a0 + i, C.a1 - i, C.b0 + i, C.b1 - i, g0 - 0.05, g1 - 0.5);
  for (const [a, bb] of [[C.a0, C.b0], [C.a1, C.b0], [C.a1, C.b1], [C.a0, C.b1]]) {
    const sa = a === C.a0 ? 1 : -1, sb = bb === C.b0 ? 1 : -1;
    box(x, "paint", Math.min(a, a + sa * 0.9), Math.max(a, a + sa * 0.9), Math.min(bb, bb + sb * 0.9), Math.max(bb, bb + sb * 0.9), CORE_PARAPET - 0.1, g1 - 0.45);
  }
  const mull = (along, lo, hi, fixed, out) => {
    const n = Math.round((hi - lo) / 1.3);
    for (let k = 1; k < n; k++) {
      const s = lo + ((hi - lo) * k) / n;
      if (along === "a") box(x, "screenBlack", s - 0.06, s + 0.06, Math.min(fixed, fixed + out), Math.max(fixed, fixed + out), g0, g1 - 0.5);
      else box(x, "screenBlack", Math.min(fixed, fixed + out), Math.max(fixed, fixed + out), s - 0.06, s + 0.06, g0, g1 - 0.5);
    }
  };
  mull("a", C.a0 + 0.9, C.a1 - 0.9, C.b1 - i, 0.08);
  mull("a", C.a0 + 0.9, C.a1 - 0.9, C.b0 + i, -0.08);
  mull("b", C.b0 + 0.9, C.b1 - 0.9, C.a1 - i, 0.08);
  mull("b", C.b0 + 0.9, C.b1 - 0.9, C.a0 + i, -0.08);
  leaning(x, DARK, C.a0 + 0.05, C.a1 - 0.05, C.b0 + 0.05, C.b1 - 0.05, g1 - 0.55, g1, LANTERN_RIM, LANTERN_RIM);
  box(x, "roofGrey", C.a0 + 0.3, C.a1 - 0.3, C.b0 + 0.3, C.b1 - 0.3, g1 - 0.2, g1 + 0.06);
  x.flush(b);
}
