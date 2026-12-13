// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2531767), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [153.3, -155.7];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 文学院 (RELATION-2531767); the map's block is 10 m high (estimated, not measured)
  "RELATION-2531767": { outer: [[-18.2, 33.7], [-5.2, 31.7], [-6.5, 24.7], [1.7, 23.5], [3.0, 30.5], [36.9, 25.4], [29.0, -23.0], [22.7, -29.7], [0.7, -44.0], [-46.0, 11.4]], holes: [[[-26.3, 9.3], [-12.2, 20.1], [20.2, 14.3], [14.8, -20.2], [4.8, -27.6]]], mapHeight: 10 },
};

/** A ring round a court. The outer points, as the pack names them: A0 the south-west corner, A1 to A4 the notch in
 * the south face, A5 the south-east corner, A6 and A7 the north-east corner's two points, A8 the north tip, A9 the
 * west corner. The court's points Aa0 to Aa4 go the same way round. */
export const OUTER = RINGS["RELATION-2531767"].outer;
export const HOLE = RINGS["RELATION-2531767"].holes[0];
export const [A0, A1, A2, A3, A4, A5, A6, A7, A8, A9] = OUTER;
export const [Aa0, Aa1, Aa2, Aa3, Aa4] = HOLE;

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
const wall = (p, q) => ({ p, q, ...frameOf(p, q) });

/** The walls, each from p to q with its frame: along it (t), out of the building (n), its length (l). The court's
 * walls go the other way round, so that n points into the court. */
export const WALL = {
  sw0: wall(A0, A1), // the south face west of the notch (nothing shows it)
  notchW: wall(A1, A2), notchN: wall(A2, A3), notchE: wall(A3, A4), // the notch (nothing shows it)
  south: wall(A4, A5), // the south face (nothing shows it but its east end, panorama 72)
  east: wall(A5, A6), // the main front, with the entrance (panorama 72)
  chamfer: wall(A6, A7), // the north-east corner (panorama 72, at its edge)
  ne: wall(A7, A8), // the north-east face (nothing shows it)
  nw: wall(A8, A9), // the north-west face: the red wing, then grey (panorama 40)
  sw: wall(A9, A0), // the south-west face (nothing shows it)
  cNE: wall(Aa4, Aa3), cE: wall(Aa3, Aa2), cS: wall(Aa2, Aa1), cSW: wall(Aa1, Aa0), cNW: wall(Aa0, Aa4), // the court
};

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (39.1, 3.3, the foot of the entrance's steps): the map's
 * ground under the outline is 3.2 m below the door's at the lowest (the notch in the south face) and 1.1 m above it
 * at the highest (the north-east corner), so FOOT is at most -4.0. */
export const FOOT = -4.0;
/** The floors of the grey wings: four storeys (panoramas 72 and 40 count them: a ground storey and three of loggias).
 * Panorama 72's angles over the east front put the loggias' floors at 1.05, 2.05 and 3.06 storeys over the door and
 * the parapet's top at 4.13 (in tan of the elevation: 0.24, 0.47, 0.71, 0.96 from 19 to 24 m); panorama 40's over
 * the north-west face at 1.05, 2.05, 3.06 and 4.13 the same. Read with the plan's distances they give storeys of 5.4
 * m, which no building of this kind has: the two panoramas' places are likely some metres nearer the walls than
 * recorded. So the storey is taken as a teaching block's, 4.2 m (ground storey 4.4), and the parapet at 4.13 of
 * them. The ground floor stands 0.9 m over the road at the door (panorama 72: the entrance's platform is three or
 * four steps up, its top 1.5 degrees under the eye at 19 m). */
export const FLOORS = [0.9, 5.3, 9.5, 13.7];
/** The roof's slab and the parapet's top (as above: 4.13 storeys of 4.2 m). */
export const ROOF = 17.4, TOP = 18.3;
/** The three corner towers (west, north-east, south-east) rise a little over the parapet, then a hipped roof:
 * panorama 72 sees the north-east tower's shoulders at the parapet's height and its ridge about 0.8 storey over
 * it, its slopes about 45 degrees and of the walls' grey brick; panorama 40 the west tower's the same. */
export const TOWER_TOP = 18.9, TOWER_RISE = 4.5;

/** The red wing (panorama 40): over a recessed ground storey, two tall storeys in a frame of red brick piers, as
 * tall together as the grey wings' three. The piers are about a third of a bay wide (1.0 m), the broad ones 1.5 m,
 * and the main block's north-east end is a blank pier some 2.4 m wide. Its levels, read as parts of the grey storeys beside it in the same view:
 * the grey soffit over the ground storey, two rows of windows, and the red band at the top. */
export const RED = { soffit: [4.9, 5.5], rows: [[6.6, 11.0], [12.5, 16.9]], band: 16.9, bay: 3.7, pier: 1.0, bigPier: 1.5, end: 2.4, proud: 0.35, recess: 2.5 };
/** The red wing runs along the north-west face from the north tip to RED_END metres from it (panorama 40: the red
 * frame ends at bearing 176 to 178 degrees, some 62 m along the face on the plan, at the west tower). It is two
 * parts: from the tip to RED_MID a long front whose ground storey is a row of red columns (behind trees in every
 * view), then the main block, whose piers stand about 3.7 m apart (panorama 40, at 0.06 m a pixel) and of which
 * only the BIG ones (two broad piers four bays apart, and the block's north-east end) come down to the ground, an
 * entrance between them. Panorama 40 reads the long front's top some 2 to 3 m under the main block's, but its
 * distances are not good enough to say so (they put the main block's top at 19.7 m and the grey's at 22 m): it is
 * drawn as high. */
export const RED_END = 62.45, RED_MID = 32, BIG = [0, 2, 6];

/** The grey wings' loggias (panorama 72, close): in pairs, each LW wide, a narrow pier between the two of a pair
 * and a wider pier between pairs; recessed LD, red at the back beside the glass, a white railing, a dark grey hood. */
export const LOGGIA = { w: 2.7, narrow: 0.75, wide: 1.2, depth: 1.2, head: 3.2, rail: 1.1, margin: 1.0 };

/** The brick's depth behind the outline (the walls are drawn as boxes from here to the outline); the core of the
 * building (a solid the brick stands on) stands CORE behind the outline. */
export const BACK = -1.3, CORE = 1.25;

/** The main entrance on the east front (panorama 72): a stone portal under a tiled roof, its middle ENTRY.s metres
 * from the south-east corner along the east face (where panorama 72's bearings put it, a little north of the middle
 * of the third of the five pairs of loggias from the south), ENTRY.w wide, standing ENTRY.out in front of the wall. */
export const ENTRY = { s: 21.5, w: 12.0, out: 4.2 };

/** The corner towers' plans (anticlockwise on the map), each a four-sided block in the corner of the ring. The
 * north-east one: panorama 72 sees its blank east face from about 11 m short of A6 (bearing 297 degrees) to the
 * corner, and the corner's short north-east face beside it at the tower's height: a block on the east face and the
 * corner, its hipped top nearly a pyramid (its ridge some 4.5 m over the eaves, seen close over the east face). The west one: panorama 40 sees it from about 10 m short of A9 (one
 * column of loggias, then narrow windows). The south-east one: panorama 72 sees a
 * hipped top over the south wing behind the east front's south end, whose loggias run on to the corner: it is
 * drawn 2 m in from the east face, its size taken as the others'. */
const E = WALL.east, NW = WALL.nw, SW = WALL.sw, S = WALL.south;
const P1 = at(A5, E, E.l - 11, 0);
export const TOWERS = {
  ne: [P1, A6, A7, [A7[0] + P1[0] - A6[0], A7[1] + P1[1] - A6[1]]],
  w: [at(A8, NW, NW.l - 10, 0), A9, at(A9, SW, 9, 0), at(at(A9, SW, 9, 0), NW, -10, 0)],
  se: [at(A4, S, S.l - 12, 0), at(A4, S, S.l - 2, 0), at(A4, S, S.l - 2, -10), at(A4, S, S.l - 12, -10)],
};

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
