// The glass corner at the north-east, facing Beijing Road ("an uninterrupted expanse of glass", the architect's
// words; 93: glass in a grid of thin mullions on the north and east, rising over the tower's roof under a flat dark
// roof), and the two boxes on the tower's roof (93): a box of glass in pale frames near the south-west, and a taller
// plant box clad in white metal over a row of dark louvred panels in white frames, with a roof of glass.
import { Boxes, FL, GLASS_TOP, GLASSC, ROOF, FOOT, box, facesOf, fbox } from "./common.js";

const GLASS = "glassGreen", FRAME = "paint", DARK = "iron", ROOFM = "roofDark";

/** The glass corner: one solid of glass, a grid of mullions standing 0.12 m out of it on all four faces (the west
 * and south faces only over the tower's roof), a white rim and a dark roof. */
function corner(x) {
  const G = GLASSC, F = facesOf(G), top = GLASS_TOP;
  box(x, GLASS, G.a0, G.a1, G.b0, G.b1, FOOT, top - 0.6);
  for (const [name, f] of Object.entries(F)) {
    const y0 = name === "north" || name === "east" ? 0 : ROOF + 1.2;
    const n = Math.round(f.len / 1.5);
    for (let i = 0; i <= n; i++) {
      const u = (f.len * i) / n;
      fbox(x, f, DARK, u - 0.03, u + 0.03, 0, 0.1, y0, top - 0.6);
    }
    for (let y = y0; y < top - 0.7; y += 1.45) fbox(x, f, DARK, 0, f.len, 0.02, 0.08, y - 0.03, y + 0.03);
    // the rim at the top
    fbox(x, f, "roofPale", -0.15, f.len + 0.15, -0.3, 0.2, top - 0.6, top);
  }
  box(x, ROOFM, G.a0 + 0.2, G.a1 - 0.2, G.b0 + 0.2, G.b1 - 0.2, top - 0.55, top - 0.25);
}

/** The roof boxes (93, read back through its camera at a guessed height: placed by eye). */
function boxes(x) {
  // the glass box: about 9 by 8 m, 3.4 m high, a pale rim
  const g = { a0: 44.6, a1: 53.4, b0: 4.4, b1: 12.2 }, F = facesOf(g), y0 = ROOF + 0.05, y1 = ROOF + 3.4;
  box(x, GLASS, g.a0, g.a1, g.b0, g.b1, y0, y1 - 0.35);
  for (const f of Object.values(F)) {
    const n = Math.round(f.len / 1.6);
    for (let i = 0; i <= n; i++) fbox(x, f, FRAME, (f.len * i) / n - 0.06, (f.len * i) / n + 0.06, 0, 0.1, y0, y1 - 0.35);
    fbox(x, f, FRAME, -0.12, f.len + 0.12, -0.4, 0.14, y1 - 0.35, y1);
  }
  box(x, "roofPale", g.a0 + 0.3, g.a1 - 0.3, g.b0 + 0.3, g.b1 - 0.3, y1 - 0.3, y1 - 0.1);
  // the plant box: about 9 by 13 m, 5.6 m high; dark louvres in its lower part, white metal over them
  const p = { a0: 47.2, a1: 55.6, b0: -9.6, b1: 3.4 }, P = facesOf(p), h0 = ROOF + 0.05, h1 = ROOF + 2.4, h2 = ROOF + 5.6;
  box(x, DARK, p.a0 + 0.1, p.a1 - 0.1, p.b0 + 0.1, p.b1 - 0.1, h0, h1 + 0.1);
  box(x, FRAME, p.a0, p.a1, p.b0, p.b1, h1, h2);
  for (const f of Object.values(P)) {
    const n = Math.round(f.len / 1.3);
    for (let i = 0; i <= n; i++) fbox(x, f, FRAME, (f.len * i) / n - 0.07, (f.len * i) / n + 0.07, -0.1, 0.04, h0, h1);
    fbox(x, f, FRAME, -0.04, f.len + 0.04, -0.1, 0.04, h0, h0 + 0.15);
  }
  box(x, GLASS, p.a0 + 0.25, p.a1 - 0.25, p.b0 + 0.25, p.b1 - 0.25, h2, h2 + 0.3);
}

export function top(b) {
  const x = new Boxes();
  corner(x);
  boxes(x);
  x.flush(b);
}
