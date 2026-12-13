// The blocks' cores and roofs. Each core is the outline moved in to where the walls' faces stand back (CORE for
// the grey blocks, whose windows sit deep between proud slabs and fins; BRICK for C's red brick), and out into
// the next block where two outlines share a wall, so that no slot opens between them. A's south entrance and C's
// main entrance are recesses notched into the cores. The roofs are flat behind parapets; no reference shows them.
import { prism } from "../../kit/plan.js";
import {
  A, A_ENTRY, A_RECESS, B, BRICK, C, C_ROOF, CORE, D, D_ROOF, FLOORS, FOOT, PORTAL, ROOF, at, insetBy, wall,
} from "./common.js";

/** A plan with a notch cut into its side k, from s0 to s1 along it, depth deep. */
function notch(plan, k, s0, s1, deep) {
  const w = wall(plan[k], plan[(k + 1) % plan.length]);
  const pts = [at(w.p, w, s0, 0), at(w.p, w, s0, -deep), at(w.p, w, s1, -deep), at(w.p, w, s1, 0)];
  return [...plan.slice(0, k + 1), ...pts, ...plan.slice(k + 1)];
}

/** A's outline moved in: CORE on its own walls; on its north and east walls, which it shares with C for part of
 * their length, also CORE (C's core reaches over to it there). */
const aCore = (d) => insetBy(A.outer, [d, d, d, d]);
const bCore = (d) => insetBy(B.outer, [d, d, d, d]);
/** C's outline moved in by BRICK on its own walls and out by CORE + 0.1 on the four it shares with A and B
 * (C4-C5 and C5-C6 with B, C7-C8 and C8-C9 with A). */
const cCore = (d, e) => insetBy(C.outer, [d, d, d, d, -e, -e, d, -e, -e, d]);
const holes = (r, d) => r.holes.map((h) => insetBy(h, h.map(() => -d)));

export function body(b) {
  // A: the ground storey with the south entrance's recess, then the storeys over it
  prism(b, notch(aCore(CORE), 1, A_ENTRY[0], A_ENTRY[1], A_RECESS - CORE), FOOT - 0.1, FLOORS[1] - 0.3, "renderGrey", holes(A, CORE));
  prism(b, aCore(CORE), FLOORS[1] - 0.32, ROOF - 0.3, "renderGrey", holes(A, CORE));
  // B
  prism(b, bCore(CORE), FOOT - 0.1, ROOF - 0.3, "renderGrey", holes(B, CORE));
  // C, with the main entrance's recess between the portal's piers (side 6: C6 to C7)
  const k = 6, s0 = PORTAL.s - PORTAL.w / 2 + PORTAL.pier, s1 = PORTAL.s + PORTAL.w / 2 - PORTAL.pier;
  prism(b, notch(cCore(BRICK, CORE + 0.1), k, s0, s1, PORTAL.recess + 0.1), FOOT - 0.16, C_ROOF - 0.3, "brick");
  // D
  prism(b, insetBy(D.outer, D.outer.map(() => CORE)), FOOT - 0.1, D_ROOF - 0.3, "renderGrey");
}

/** The flat roofs, a little in from the parapets' backs (no reference shows them: plain grey slabs). */
export function roof(b) {
  prism(b, aCore(CORE + 0.2), ROOF - 0.45, ROOF, "roofGrey", holes(A, CORE + 0.2));
  prism(b, bCore(CORE + 0.2), ROOF - 0.45, ROOF, "roofGrey", holes(B, CORE + 0.2));
  prism(b, cCore(BRICK + 0.15, CORE - 0.1), C_ROOF - 0.45, C_ROOF, "roofGrey");
  prism(b, insetBy(D.outer, D.outer.map(() => CORE + 0.2)), D_ROOF - 0.45, D_ROOF, "roofGrey");
}
