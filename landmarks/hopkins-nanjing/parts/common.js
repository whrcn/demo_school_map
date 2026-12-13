// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. No photo sphere stands within 250 m. The references are three Commons
// photographs: 93 (Haha169, "HNC Campus") a view from high up to the south-east, looking north-west over the new
// building to the corner of Shanghai Road and Beijing West Road; 50 (Kantgrad, "Hopkins-Nanjing") the new
// building's west face from the courtyard; 86 (Haha169) the west gate on Shanghai Road, which stands outside the
// outline. In 93 the name 中美文化研究中心 is written in gold, top to bottom, on the plain stone wall at the south
// end of the east front.
//
// The camera of 93 was fitted to fourteen points of the new building read on it (tools/fit93.py in the reference
// pack, outside the repository): the outline's south side (44.0 m from A8 to A9) and the north side give the
// scale; the fit leaves 7.5 px between the points and where they fall. The fit gives the new building's plan and
// heights below ("fit 93"); the old buildings' places were read back through the same camera (tools/back93.py).
import { Boxes, frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-156050889), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-17273.7, -6563.2];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 中美文化交流中心 (WAY-156050889); the map's block is 10 m high (estimated, not measured)
  "WAY-156050889": { outer: [[-47.0, -20.1], [-37.0, -19.1], [-41.1, 22.1], [-56.6, 20.5], [-60.0, 54.1], [-29.8, 56.6], [-25.6, 9.8], [12.7, 13.6], [12.1, 20.5], [55.9, 24.8], [61.1, -27.6], [-45.3, -38.1]], holes: [], mapHeight: 10 },
};
export const OUT = RINGS["WAY-156050889"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
/** Every side of the outline runs one of two ways, square to each other within 0.1 m: the north side (A11 to A10)
 * is turned 5.64 degrees from x. Everything is drawn in its frame: `a` along the north side (east), `b` square to
 * it (south), about the model's origin. The outline's points in (a, b): A0 -48.75, -15.39; A1 -38.70, -15.37;
 * A2 -38.73, 26.03; A3 -54.31, 25.96; A4 -54.40, 59.73; A5 -24.10, 59.25; A6 -24.51, 12.27; A7 13.97, 12.29;
 * A8 14.05, 19.21; A9 58.07, 19.19; A10 58.09, -33.47; A11 -48.82, -33.47. */
export const FRAME = frameOf(OUT[11], OUT[10]);
/** A point of the building's frame in the model's (x, z). */
export const xz = (a, b) => [a * FRAME.t[0] + b * FRAME.n[0], a * FRAME.t[1] + b * FRAME.n[1]];
/** A box in the building's frame: a0 to a1 east, b0 to b1 south, y0 to y1. */
export const box = (x, m, a0, a1, b0, b1, y0, y1) => {
  if (a1 > a0 && b1 > b0 && y1 > y0) x.add(m, [0, 0], FRAME, a0, a1, b0, b1, y0, y1);
};
export { Boxes };

/** The outline's sides in (a, b): east (A9 to A10), north, south of the new range (A8 to A9), south of the old
 * range (A6 to A7), the old range's west end (A6), the west sides (A1 to A2, A11 to A0). */
export const E = 58.08, N = -33.47, S = 19.2, S_OLD = 12.28, A6 = -24.5, W1 = -38.7, W0 = -48.8;

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. `pack.py ground`
 * at the door (58.2, 1.6), 19.9 m above sea level: the map's ground under A0 to A11 is -2.3, -1.8, -3.9, -3.9, -5.2,
 * -3.9, -3.0, +0.6, +0.3, -1.2, +0.2, +0.8 m against the door's (nowhere more than 0.8 m above it); FOOT as it
 * prints. */
export const FOOT = -6.0;
/**
 * The new building's floors (the Samuel Pollard Building, by Perkins Eastman: "the new ten-story academic
 * building", 9,500 m², "the glass corner facing Beijing Road"; perkinseastman.com). Storeys counted: in 93 the
 * tower's east face has a column of single windows at its north end, ten in all, the top five beside five rows of
 * long windows; its south face shows five windows over the five storeys of the south range. In 50 the west face
 * has the same five rows over a storey of louvres and four storeys of glass. The fit of 93 puts the tower's
 * parapet 44.9 m up, so ten storeys of about 4.35 m (an academic building's), the ground storey 4.8 m.
 * FL[k] is the floor of storey k + 1; FL[10] the roof.
 */
export const FL = [0, 4.8, 9.15, 13.5, 17.85, 22.2, 26.55, 30.9, 35.25, 39.6, 43.95];
export const ROOF = FL[10], PARAPET = 45.0;
/** The south range and the east front's stone wall and glass screen: five storeys, the parapet 21.5 m up (fit 93:
 * 21.5); its floors are drawn 3.9 m apart, the ground storey 4.8 m. */
export const LFL = [0, 4.8, 8.7, 12.6, 16.5, 20.4];
export const LOW = 20.4, LOW_PARAPET = 21.5;
/** The glass corner rises over the tower's roof to 49.2 m (fit 93; 50: a band of glass over the north end of the
 * west face's top). */
export const GLASS_TOP = 49.2;

// ---- the new building in plan (a, b): fit 93 ---------------------------------------------------------------
/** The tower: its west face at a 41.3 (fit 41.25), its south face at b 13.45 (fit), its east face 1.6 m behind
 * the outline (fit 58.35 for the corner, 1.1 m behind it drawn; 93 shows the glass screen standing before it, the stone wall's top running
 * on before its foot). It runs north to the outline's north side: the glass corner fills its north-east part and
 * 50 shows its west face red to the north end. */
export const TOWER = { a0: 41.3, a1: E - 1.1, b0: N, b1: 13.45 };
/** The glass corner (fit 93: a 43.6 to 56.3, b -33.5 to -21.3; its east face 1.3 m behind the tower's, as 93 shows it): glass on the north and east, the tower's west part
 * red before it on the north. */
export const GLASSC = { a0: 43.6, a1: E - 2.4, b0: N, b1: -21.3 };
/** The south range: the stone block south of the tower (fit 93: its west end at a 41.3 with the tower's, 5.8 m
 * deep), and west of it the wing with the roof terrace (fit 93: its north face at b 9.6) to the outline's step
 * at A8. */
export const STONE = { a0: TOWER.a0, a1: E, b0: TOWER.b1, b1: S };
export const TERRACE = { a0: 14.05, a1: TOWER.a0, b0: 9.6, b1: S };
/** The east front (fit 93): the stone wall from the south-east corner to b 6.4, the glass screen on to b -14.6. */
export const FRONT = { stone: [6.4, S], screen: [-14.6, 6.4], out: 0 };

// ---- the old buildings (1986) in plan (a, b): read back through 93's camera -----------------------------------
/** The north range along Beijing West Road: five storeys (50: the old wall beside the new one, five storeys under a
 * slope of green tiles; 93: five rows of windows), its south face at b -20 (93 at 20 m up: b -20 to -12; the
 * face is not square to the outline in the reading, which is not trusted further). East of it the new white
 * link block, five storeys (50), to the tower. */
export const NORTH = { a0: -28.0, a1: 20.0, b0: N, b1: -20.0, top: 18.4 };
/** West of it a lower block of three storeys to the outline's west side (93: a roof garden there, at a height that
 * the camera cannot tell; drawn as a flat roof), and a small penthouse at the five-storey range's west end (93). */
export const NW = { a0: W0, a1: NORTH.a0, b0: N, b1: -20.0, top: 10.6 };
export const PENT = { a0: -27.4, a1: -18.0, b0: -32.6, b1: -26.0, top: 21.8 };
export const LINK = { a0: 20.0, a1: TOWER.a0, b0: N, b1: -20.0 };
/** The south range west of the new wing: three storeys (93 at 10 m up its south face falls on the outline's A6 to
 * A7 and its west end near A6), its north face at b 0 (93). It runs on west to the low west range, behind the
 * south-west wing's neck. */
export const SOUTH = { a0: -32.0, a1: TERRACE.a0, b0: 0, b1: S_OLD, top: 10.4 };
/** The low west range with the dark roof in squares and an arcade on the courtyard (93: at 8 m up, from b -19 to
 * 12, its courtyard side at a -32). Only its part inside the outline is drawn (93 puts its roof out to a -51). */
export const WEST = { a0: W1, a1: -32.0, b0: -20.0, b1: S_OLD, top: 7.6 };
/** The south-west wing (A2 to A6): three storeys (93: three rows of windows on its east face over the court). */
export const SW = { top: 10.6 };

/** The old buildings' storeys: 3.4 m. */
export const OLD_STOREY = 3.4;

// ---- faces ------------------------------------------------------------------------------------------------
/** The four faces of a block {a0, a1, b0, b1}: each a length and a map from (u along it, d out of it) to (a, b).
 * u runs west to east on the south and north faces, north to south on the east and west faces. */
export function facesOf(B) {
  return {
    south: { len: B.a1 - B.a0, ab: (u, d) => [B.a0 + u, B.b1 + d] },
    north: { len: B.a1 - B.a0, ab: (u, d) => [B.a0 + u, B.b0 - d] },
    east: { len: B.b1 - B.b0, ab: (u, d) => [B.a1 + d, B.b0 + u] },
    west: { len: B.b1 - B.b0, ab: (u, d) => [B.a0 - d, B.b0 + u] },
  };
}
/** A box on a face: u0 to u1 along it, d0 to d1 out of it, y0 to y1. */
export function fbox(x, face, m, u0, u1, d0, d1, y0, y1) {
  const [a0, b0] = face.ab(u0, d0), [a1, b1] = face.ab(u1, d1);
  box(x, m, Math.min(a0, a1), Math.max(a0, a1), Math.min(b0, b1), Math.max(b0, b1), y0, y1);
}

/**
 * A wall on a face from u0 to u1 and y0 to y1, d0 to d1 out of it, with rectangular openings [u0, u1, y0, y1] left
 * in it: cut into level strips at every opening's sill and head, each strip drawn between the openings in it.
 */
export function openWall(x, f, m, u0, u1, y0, y1, d0, d1, holes) {
  const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]]).filter((y) => y > y0 && y < y1)])].sort((p, q) => p - q);
  for (let k = 0; k + 1 < ys.length; k++) {
    const ya = ys[k], yb = ys[k + 1];
    const cut = holes.filter((h) => h[2] <= ya + 1e-6 && h[3] >= yb - 1e-6).map((h) => [Math.max(u0, h[0]), Math.min(u1, h[1])]).filter((c) => c[1] > c[0]).sort((p, q) => p[0] - q[0]);
    let u = u0;
    for (const [c0, c1] of cut) {
      if (c0 > u) fbox(x, f, m, u, c0, d0, d1, ya, yb);
      u = Math.max(u, c1);
    }
    if (u < u1) fbox(x, f, m, u, u1, d0, d1, ya, yb);
  }
}

/** Glass in an opening, a little wider and taller than it so that its edges stand in the wall, at depth d. */
export function pane(x, f, m, h, d0, d1) {
  fbox(x, f, m, h[0] - 0.05, h[1] + 0.05, d0, d1, h[2] - 0.05, h[3] + 0.05);
}
