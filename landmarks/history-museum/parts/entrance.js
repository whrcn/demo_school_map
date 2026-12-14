// The main entrance, in the middle of the north front (197, taken square on; web: a marble door surround, on the
// campus axis facing 北大楼). A pale stone surround stands out of the brick between the bay's two red columns:
// an outer pier, a narrow dark opening with a lattice and an inner pier each side of the door, a stone dado to
// the plinth's height under them, and over the openings a frieze with the museum's name (a plain panel here) and
// a stone cornice. On the cornice a small lean-to canopy of round tiles, its ends hipped and turned up, with a
// curled ornament at each end of its ridge (plain blocks). The door: two dark leaves, a lattice in their upper
// part and plain panels below, and a lattice panel over them. In front a broad platform, where two stone lions
// sit on pedestals (the pedestals are drawn, the lions are not), and two steps down from it between sloping
// cheeks. Sizes and what they were read from: parts/common.js (SURROUND, LEAVES, CANOPY, PLATFORM, STEPS,
// PEDESTAL). No lettering, plaque or lamp is drawn.
import { Boxes } from "../../kit/plan.js";
import {
  CANOPY, CROSS_WALLS, FLOOR, FOOT, LEAVES, PEDESTAL, PLATFORM, PLINTH, STEPS, STEPS_OUT, SURROUND,
} from "./common.js";
import { LOWER } from "./layout.js";
import { solid } from "./shapes.js";

const STONE = "claddingPale", TILE = "roofDark", DARK = "screenBlack", VOID = "void";

/** The door's wall (the middle block's north side) and the door's centre along it. */
const I = LOWER.findIndex((L) => L.door !== null);
export const DOOR_WALL = CROSS_WALLS[I], DOOR_AT = LOWER[I].door;
export { STEPS_OUT };

export function entrance(b) {
  const bx = new Boxes(), w = DOOR_WALL, m = DOOR_AT;
  // u: metres along the wall from the door's axis; d: metres out of the brick's face; y up
  const add = (mat, u0, u1, d0, d1, y0, y1) => bx.add(mat, w.p, w, m + Math.min(u0, u1), m + Math.max(u0, u1), d0, d1, y0, y1);
  const pt = (u, d, y) => [w.p[0] + (m + u) * w.t[0] + d * w.n[0], y, w.p[1] + (m + u) * w.t[1] + d * w.n[1]];
  /** Both sides of the axis: f(sign). */
  const both = (f) => { f(-1); f(1); };
  /** A thin bar in an upright plane from (u0, y0) to (u1, y1), `half` wide, from d0 to d1 out. */
  const bar = (mat, u0, y0, u1, y1, half, d0, d1) => {
    const l = Math.hypot(u1 - u0, y1 - y0), nu = (-(y1 - y0) / l) * half, ny = ((u1 - u0) / l) * half;
    const ring = (d) => [pt(u0 - nu, d, y0 - ny), pt(u1 - nu, d, y1 - ny), pt(u1 + nu, d, y1 + ny), pt(u0 + nu, d, y0 + ny)];
    solid(bx, mat, ring(d0), ring(d1));
  };
  /** A band along a line from a to b ([u, d, y]), `half` wide each side across it on the plan, h0 to h1 above it. */
  const band = (mat, a, c, half, h0, h1) => {
    const l = Math.hypot(c[0] - a[0], c[1] - a[1]), nu = (-(c[1] - a[1]) / l) * half, nd = ((c[0] - a[0]) / l) * half;
    const ring = (h) => [pt(a[0] - nu, a[1] - nd, a[2] + h), pt(c[0] - nu, c[1] - nd, c[2] + h), pt(c[0] + nu, c[1] + nd, c[2] + h), pt(a[0] + nu, a[1] + nd, a[2] + h)];
    solid(bx, mat, ring(h0), ring(h1));
  };
  /** A lattice of bars at 45 degrees both ways inside a rectangle, `step` apart along u. */
  const diagonals = (mat, u0, u1, y0, y1, step, half, d0, d1) => {
    for (let c = u0 - y1 + step / 2; c < u1 - y0; c += step) {          // u - y = c
      const ya = Math.max(y0, u0 - c), yb = Math.min(y1, u1 - c);
      if (yb - ya > 0.02) bar(mat, ya + c, ya, yb + c, yb, half, d0, d1);
    }
    for (let c = u0 + y0 + step / 2; c < u1 + y1; c += step) {          // u + y = c
      const ya = Math.max(y0, c - u1), yb = Math.min(y1, c - u0);
      if (yb - ya > 0.02) bar(mat, c - ya, ya, c - yb, yb, half, d0, d1);
    }
  };

  const S = SURROUND, D = S.door, IN = D + S.inner, OP = IN + S.open, H = S.half;

  // ---- the surround (197) ----
  both((g) => {
    add(STONE, g * D, g * H, -0.05, S.out, PLATFORM.top - 0.05, PLINTH);          // the dado, to the plinth's height
    add(STONE, g * D, g * IN, -0.05, S.out, PLINTH - 0.01, S.top + 0.01);         // the pier beside the door
    add(STONE, g * OP, g * H, -0.05, S.out, PLINTH - 0.01, S.top + 0.01);         // the outer pier
    // the narrow side opening: a dark back a little in from the piers' face, and a fret lattice before it
    add(VOID, g * (IN - 0.02), g * (OP + 0.02), 0.06, 0.1, PLINTH - 0.02, S.top + 0.02);
    const a = g * IN, c = g * OP, f = 0.04;
    add(DARK, a, a + g * f, 0.1, 0.14, PLINTH, S.top);
    add(DARK, c - g * f, c, 0.1, 0.14, PLINTH, S.top);
    add(DARK, a, c, 0.1, 0.14, PLINTH, PLINTH + f);
    add(DARK, a, c, 0.1, 0.14, S.top - f, S.top);
    for (const q of [1 / 3, 2 / 3]) { const u = a + (c - a) * q; add(DARK, u - 0.015, u + 0.015, 0.1, 0.13, PLINTH + f, S.top - f); }
    for (let y = PLINTH + 0.3; y < S.top - 0.15; y += 0.3) add(DARK, a + g * f, c - g * f, 0.1, 0.13, y - 0.015, y + 0.015);
  });
  add(STONE, -H, H, -0.05, S.out, S.top, S.frieze);                                // the frieze over the openings
  add(STONE, -1.3, 1.3, S.out - 0.02, S.out + 0.02, 4.12, 4.55);                   // a plain panel where the name is
  add(STONE, -H - 0.1, H + 0.1, -0.04, S.out + 0.1, S.frieze, S.cornice[0]);      // the cornice: a fascia
  add(STONE, -H - 0.2, H + 0.2, -0.04, S.out + 0.23, S.cornice[0], S.cornice[1]); // and the slab over it

  // ---- the door (197): a dark frame, two leaves, a lattice panel over them ----
  add(VOID, -D - 0.03, D + 0.03, -0.22, -0.16, FLOOR - 0.02, S.top + 0.02);        // the dark ground of it all
  both((g) => add(DARK, g * (D - 0.07), g * (D + 0.03), -0.16, -0.08, FLOOR, S.top)); // the jambs
  add(DARK, -D, D, -0.16, -0.08, S.top - 0.06, S.top);                              // the head
  add(DARK, -D, D, -0.16, -0.08, LEAVES.top, LEAVES.rail);                          // the rail under the panel
  diagonals(DARK, -D + 0.07, D - 0.07, LEAVES.rail, S.top - 0.06, 0.2, 0.014, -0.16, -0.12);
  add(DARK, -D + 0.07, D - 0.07, -0.16, -0.12, (LEAVES.rail + S.top) / 2 - 0.012, (LEAVES.rail + S.top) / 2 + 0.012);
  add(DARK, -0.035, 0.035, -0.16, -0.1, FLOOR, LEAVES.top);                         // where the leaves meet
  both((g) => {
    const u0 = g * 0.035, u1 = g * (D - 0.07);
    // each leaf: rails at the foot, the lock and the top; a raised panel below; the lattice above (197)
    for (const [y0, y1] of [[FLOOR, 0.86], [1.44, 1.85], [3.1, LEAVES.top]]) add(DARK, u0, u1, -0.16, -0.1, y0, y1);
    add(DARK, u0 + g * 0.09, u1 - g * 0.09, -0.16, -0.13, 0.95, 1.35);
    diagonals(DARK, Math.min(u0, u1), Math.max(u0, u1), 1.85, 3.1, 0.13, 0.012, -0.16, -0.125);
  });
  add(STONE, -D - 0.08, D + 0.08, -0.35, S.out + 0.05, PLATFORM.top - 0.05, FLOOR);  // the sill

  // ---- the canopy on the cornice (197) ----
  const C = CANOPY, y0 = S.cornice[1];
  add(TILE, -C.half, C.half, -0.1, C.out + 0.03, y0 - 0.12, C.eave);               // its bed: the eave's dark band (197)
  const e = (u, y) => pt(u, C.out, y), r = (u) => pt(u, 0, C.ridge);
  const k = C.half - 0.5, up = C.eave + C.turn;
  const top = (p) => [p[0], p[1] + 0.001, p[2]];
  // the front slope, its ends turned up, and the hipped ends down to the wall
  bx.quad(TILE, e(-k, C.eave), e(k, C.eave), r(C.ridgeHalf), r(-C.ridgeHalf));
  both((g) => {
    const tri = g < 0 ? [e(-C.half, up), e(-k, C.eave), r(-C.ridgeHalf)] : [e(k, C.eave), e(C.half, up), r(C.ridgeHalf)];
    bx.tri(TILE, ...tri);
    const end = [r(g * C.ridgeHalf), pt(g * C.half, C.out, up), pt(g * C.half, 0, up)];
    if (g < 0) bx.tri(TILE, end[0], end[2], end[1]); else bx.tri(TILE, ...end);
    // under the turned-up corner: its front and its end, closed down to the bed
    solid(bx, TILE, [pt(g * C.half, C.out, C.eave - 0.02), pt(g * k, C.out, C.eave - 0.02), pt(g * k, C.out - 0.02, C.eave - 0.02), pt(g * C.half, C.out - 0.02, C.eave - 0.02)],
      [top(e(g * C.half, up)), top(e(g * k, C.eave)), pt(g * k, C.out - 0.02, C.eave), pt(g * C.half, C.out - 0.02, up)]);
    solid(bx, TILE, [pt(g * C.half, 0, C.eave - 0.02), pt(g * C.half, C.out, C.eave - 0.02), pt(g * (C.half - 0.02), C.out, C.eave - 0.02), pt(g * (C.half - 0.02), 0, C.eave - 0.02)],
      [pt(g * C.half, 0, up), pt(g * C.half, C.out, up), pt(g * (C.half - 0.02), C.out, up), pt(g * (C.half - 0.02), 0, up)]);
  });
  // the rows of round tiles, eave to ridge (or to where the slope's end cuts them)
  const yAt = (d) => C.eave + (C.ridge - C.eave) * (1 - d / C.out);
  for (let u = -k + 0.12; u <= k - 0.12 + 1e-6; u += 0.26) {
    const a = Math.abs(u), dEnd = a <= C.ridgeHalf ? 0.05 : (C.out * (a - C.ridgeHalf)) / (k - C.ridgeHalf);
    if (C.out - dEnd < 0.12) continue;
    const foot = [pt(u - 0.04, C.out, yAt(C.out)), pt(u + 0.04, C.out, yAt(C.out)), pt(u + 0.04, dEnd, yAt(dEnd)), pt(u - 0.04, dEnd, yAt(dEnd))];
    solid(bx, TILE, foot.map((p) => [p[0], p[1] - 0.02, p[2]]), foot.map((p) => [p[0], p[1] + 0.06, p[2]]));
  }
  add(DARK, -C.ridgeHalf - 0.05, C.ridgeHalf + 0.05, -0.04, 0.16, C.ridge - 0.12, C.ridge + 0.1);   // the ridge
  both((g) => {
    // the hip: a low band from the ridge's end to the corner, its tip turning up past the corner, and the
    // ridge's curled ornament at its end (a plain block)
    band(TILE, [g * C.ridgeHalf, 0, C.ridge], [g * C.half, C.out, up], 0.06, -0.03, 0.1);
    band(TILE, [g * (C.half - 0.1), C.out - 0.1, up], [g * (C.half + 0.18), C.out + 0.18, up + 0.2], 0.05, -0.03, 0.08);
    add(DARK, g * (C.ridgeHalf - 0.12), g * (C.ridgeHalf + 0.16), -0.04, 0.28, C.ridge - 0.05, C.ridge + 0.42);
  });

  // ---- the platform, the pedestals, the steps (197) ----
  const P = PLATFORM;
  add(STONE, -P.half, P.half, 0, P.out, FOOT, P.top);
  both((g) => add(STONE, g * (PEDESTAL.at - PEDESTAL.half), g * (PEDESTAL.at + PEDESTAL.half), PEDESTAL.d[0], PEDESTAL.d[1], P.top - 0.05, PEDESTAL.top));
  for (let j = 1; j <= STEPS.n; j++) {
    add(STONE, -STEPS.half + 0.01 * j, STEPS.half - 0.01 * j, P.out - 0.05, P.out + j * STEPS.tread, FOOT - 0.01 * j, P.top - j * STEPS.rise);
  }
  // the sloping cheeks each side of the steps, from the platform's edge down to the ground
  both((g) => {
    const u0 = g * (STEPS.half - 0.01), u1 = g * P.half, d0 = P.out - 0.05, d1 = STEPS_OUT;
    const ring = (yA, yB) => [pt(u0, d0, yA), pt(u1, d0, yA), pt(u1, d1, yB), pt(u0, d1, yB)];
    solid(bx, STONE, ring(FOOT - 0.03, FOOT - 0.03), ring(P.top - 0.005, 0.08));
  });
  bx.flush(b);
}
