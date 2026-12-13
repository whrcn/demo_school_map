// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. One photo sphere shows the building well: panorama 40 (2018), from the
// road south-east of the main front.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2531766), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [70, -103.4];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 哲学系 (RELATION-2531766); the map's block is 10 m high (estimated, not measured)
  "RELATION-2531766": { outer: [[3.3, 37.1], [31.2, 4.1], [31.4, -7.0], [27.3, -6.4], [23.3, -32.8], [-10.9, -27.6], [-39.2, 7.8]], holes: [[[17.0, -19.6], [-2.5, -16.0], [-18.9, 4.9], [-0.2, 17.6], [19.5, -5.1]]], mapHeight: 10 },
};

/** The outline as the pack names its points: a ring of wings round a five-sided court. A0 the south tip, A1 the
 * east end of the main front (A0 to A1, the south-east face, panorama 40), A1 A2 A3 a stub 4 m wide on the east
 * end, which is a tall tower (panorama 40), A3 to A4 the east wing's outer face, A4 to A5 the north face, A5 to A6 the
 * north-west face, A6 to A0 the south-west face. The court's points Aa0 to Aa4. */
export const OUT = RINGS["RELATION-2531766"].outer;
export const [A0, A1, A2, A3, A4, A5, A6] = OUT;
/** The court, turned to go clockwise on the map, so that each of its walls' `n` points into the court. */
export const COURT = [...RINGS["RELATION-2531766"].holes[0]].reverse();

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });

/** Where two lines meet, each a point and a direction. */
export function meet(p, u, q, v) {
  const den = u[0] * v[1] - u[1] * v[0];
  const s = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return [p[0] + u[0] * s, p[1] + u[1] * s];
}

// ---- heights, metres above the ground at the foot of the front steps (y = 0); all estimated --------------
/** The walls go down to here. The config's `door` is an anchor in the east wing, (21.5, -17.0), not the entrance
 * (see the config's note): there `pack.py ground` puts the map's ground under the front's ends (A0, A1) 2.9 and 2.6 m
 * below it, under the north-west corner (A5) 4.4 m above it. FOOT is as it prints. */
export const FOOT = -3.5;
/** The ground floor and the portal's floor: eight steps over the road (panorama 40: about eight steps, 0.15 m). */
export const GROUND = 1.2;
/** Four storeys (panorama 40 counts them on the main front: a tall ground storey, three storeys of windows over it).
 * The sphere is not quite level (the same row of windows reads 2 to 3 degrees higher over the portal than west of
 * it), so its angles give the heights only as parts of a storey: the rows of rails stand 0.131 to 0.152 of the
 * distance apart, the openings 0.66 of a storey tall, the brick between them 0.34. So storeys of 3.9 m, a teaching
 * block's, and a ground storey of 4.5 m (its window heads stand just under the first row's rails). */
export const FLOORS = [1.2, 5.7, 9.6, 13.5];
/** The flat roof, and the parapet's top: the top row's hoods stand about 0.8 m under the front's top edge
 * (panorama 40). Four storeys of the heights above: 17.4 m over the road. Read with the fitted distance (27.5 m) the
 * front's east end is 33 degrees up, 19.5 m: the sphere's tilt and the distance make that uncertain by 2 m. */
export const ROOF = 16.9, PARAPET = 17.4;
/** The tower on the east stub (A1 A2 A3): from panorama 40 (fitted place (39.6, 32.9)) its top is 38 degrees up at its
 * nearest corner (bearing 341, the plan's T1 343), the front's top 33.5 degrees at its east end; with the plan's
 * distances (30.7 and 27.6 m) the tower stands 1.31 times as high over the camera as the front: 22.3 m over the road,
 * taken as 23.0, a storey and a half over the front's parapet, since the model drawn so and seen from the fitted place
 * puts the top still 1.5 degrees under the photograph's. Its south face stands TOWER_BACK behind the front's
 * (panorama 40 shows it in shadow, a little back); the front ends FRONT_END short of A1 (panorama 40: the front's east
 * end at bearing 335, the tower's lit east face from 341 to 348, which the plan's T1 and A2 give from the fitted place). */
export const TOWER_TOP = 23.0, TOWER_BACK = 0.8, FRONT_END = 4.8;

// ---- the walls --------------------------------------------------------------------------------------------
/** The windows go in pairs (panorama 40, the front, read as parts of a storey and of the portal's width, 14.5 m,
 * over which two pairs stand): each window an opening WIN wide, the two of a pair PIER apart, the pairs MODULE apart
 * (2.0 m of brick between pairs). A red panel RED wide fills each window's outer side (left in the left window of a
 * pair, right in the right one), dark-framed glass the rest; white rails cross the opening's lower part; a dark
 * grey hood stands out over its head. */
export const WIN = 2.0, PIER = 0.8, MODULE = 6.8, RED = 0.6;
/** In an upper storey, from its floor: the opening from SILL to HEAD (0.66 of a storey), the rails to RAIL. In the
 * ground storey, the opening from G_SILL to G_HEAD in a pale stone surround, a hood over it (panorama 40, west of the
 * portal). */
export const SILL = 0.3, HEAD = 2.85, RAIL = 1.1, G_SILL = 0.5, G_HEAD = 3.9;

/** The brick's depth behind the outline (the walls are boxes from here to the outline); the core stands CORE
 * behind the outline. */
export const BACK = -1.3, CORE = 1.25;

/** The main front, A0 to A1, and its portal (panorama 40, 哲学系 in gold on its band). The panorama's place fitted to
 * the front: its horizontal lines level at bearing 312 (the plan's normal looks 310), the front's east end at bearing
 * 335, the portal from bearing 299 to 331: the place is (39.6, 32.9), 25 m from the front, 18 m south
 * of where it is recorded. So the portal stands from s0 to s1 along the front from
 * A0 (14.5 m wide), `out` proud of the brick; piers `pier` wide at both ends; over the glazed opening (to `glass`) a
 * dark recessed lintel to `band`, the band with the name to `top`, a thin cornice to `cornice`, just under the second
 * floor's sills (panorama 40: in parts of a storey, the lintel 0.23, the band 0.53, the cornice 0.1). Before it a landing
 * `landing` deep and seven steps down to the road, `tread` deep. */
export const PORTAL = { s0: 21.95, s1: 36.45, out: 1.5, pier: 2.4, band: 7.3, top: 9.35, cornice: 9.75, glass: 6.45, landing: 2.5, tread: 0.4, steps: [20.4, 38.0] };

/** The walls, each from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const WALL = {
  front: wall(A0, A1), // the main front, south-east (panorama 40)
  east: wall(A3, A4), // the east wing's outer face (nothing shows it)
  north: wall(A4, A5), // (nothing shows it)
  nw: wall(A5, A6), // (nothing shows it)
  sw: wall(A6, A0), // (nothing shows it)
};
/** The court's walls (nothing shows them), each `n` into the court. */
export const COURT_WALLS = COURT.map((p, k) => wall(p, COURT[(k + 1) % COURT.length]));

/** The tower's plan: its south face TOWER_BACK behind the front from FRONT_END short of A1 to the east face's line,
 * then A2, A3. */
const F = WALL.front;
const T0 = at(A0, F, F.l - FRONT_END, -TOWER_BACK);
const T1 = meet(T0, F.t, A1, [A2[0] - A1[0], A2[1] - A1[1]]);
export const TOWER = [T0, T1, A2, A3];
/** The main block's plan: the outline less the tower, with the 0.8 m return where the front ends (FE to T0). */
export const FE = at(A0, F, F.l - FRONT_END, 0);
export const MAIN = [A0, FE, T0, A3, A4, A5, A6];
export const TOWER_WALLS = TOWER.map((p, k) => wall(p, TOWER[(k + 1) % TOWER.length]));

/** A closed plan with each side moved inward by its own distance (d[k] for the side from point k to k + 1):
 * each point where its two moved sides meet. */
export function insetBy(plan, d) {
  const n = plan.length;
  const line = (k) => {
    const p = plan[k], q = plan[(k + 1) % n], f = frameOf(p, q);
    return { p: [p[0] - f.n[0] * d[k], p[1] - f.n[1] * d[k]], t: f.t };
  };
  return plan.map((_, k) => {
    const a = line((k + n - 1) % n), b = line(k);
    const den = a.t[0] * b.t[1] - a.t[1] * b.t[0];
    if (Math.abs(den) < 1e-9) return b.p;
    const s = ((b.p[0] - a.p[0]) * b.t[1] - (b.p[1] - a.p[1]) * b.t[0]) / den;
    return [a.p[0] + a.t[0] * s, a.p[1] + a.t[1] * s];
  });
}

/**
 * A wall of `material` along w from s0 to s1, from d0 to d1 out of the outline, from y0 to y1, with openings
 * [a, b, y0, y1] left out of it: the solid is cut in upright strips at the openings' sides, and each strip is
 * the height less the openings over it.
 */
export function pierced(x, material, w, s0, s1, d0, d1, y0, y1, holes = []) {
  const hs = holes.map(([a, b, c, e]) => [Math.max(a, s0), Math.min(b, s1), Math.max(c, y0), Math.min(e, y1)]).filter(([a, b, c, e]) => b - a > 0.01 && e - c > 0.01);
  const cuts = [...new Set([s0, s1, ...hs.flatMap(([a, b]) => [a, b])])].sort((p, q) => p - q);
  for (let i = 0; i + 1 < cuts.length; i++) {
    const u = cuts[i], v = cuts[i + 1];
    if (v - u < 1e-3) continue;
    const over = hs.filter(([a, b]) => a <= u + 1e-6 && b >= v - 1e-6).map(([, , c, e]) => [c, e]).sort((p, q) => p[0] - q[0]);
    let y = y0;
    for (const [c, e] of over) {
      if (c - y > 0.01) x.add(material, w.p, w, u, v, d0, d1, y, c);
      y = Math.max(y, e);
    }
    if (y1 - y > 0.01) x.add(material, w.p, w, u, v, d0, d1, y, y1);
  }
}

/** The centres of the pairs of windows along a wall from s0 to s1: MODULE apart, through `anchor` when given (else
 * centred), as many as fit with `margin` of brick beyond the outer windows. */
export function pairs(s0, s1, { anchor = null, margin = 1.2 } = {}) {
  const half = PIER / 2 + WIN, lo = s0 + margin + half, hi = s1 - margin - half;
  if (hi < lo) return [];
  const a = anchor ?? (lo + hi) / 2;
  const out = [];
  for (let c = a - Math.floor((a - lo) / MODULE + 1e-6) * MODULE; c <= hi + 1e-6; c += MODULE) out.push(c);
  return out;
}
