// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187964913), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [124.5, -762.7];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 左涤江楼 (WAY-187964913); the map's block is 18 m high (osm-levels, not measured)
  "WAY-187964913": { outer: [[-16.5, -19.2], [-29.9, -16.9], [-24.5, 14.6], [39.3, 3.8], [37.0, -9.5], [-13.4, -1.0]], holes: [], mapHeight: 18 },
};

/** The L: a west wing running north and south, and an east wing running east from its south half. Its corners:
 * the west wing's north-east (NE) and north-west (NW) corners, the south-west (SW), the east wing's south-east
 * (SE) and north-east (EN) corners, and the inner corner (IN) where the entrance stands. */
export const RING = RINGS["WAY-187964913"].outer;
export const [NE, NW, SW, SE, EN, IN] = RING;

const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
/** The six walls, each from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const WALL = {
  north: wall(NE, NW), west: wall(NW, SW), south: wall(SW, SE), east: wall(SE, EN), northE: wall(EN, IN), inner: wall(IN, NE),
};

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (-10.1, -7.8): the map's ground under the outline is
 * 0.4 m below the door's at the lowest and 0.5 m above it at the highest, so FOOT is at most -1.0. */
export const FOOT = -1.0;
/** Five storeys all round, counted on the west wing's north face (panorama 11) and on the south face (panorama
 * 88: a tall ground storey behind fins, four storeys of louvred window bands over it). The ground storey is the
 * tallest: on the south face the brick of the upper storeys stands over it on a soffit read at about 6 m from
 * panorama 88 (10.8 m away, +22.5 degrees), on the north face its window band's head reads at 4.4 m. */
export const GROUND = 5.0;
/** The upper storeys: panorama 11, 21.9 m from the west wing's north-east corner, reads the bands' heads 2.8 to
 * 3.3 m apart (its place is uncertain by a few metres and its bearings come out 3 to 5 degrees off the outline's
 * corners); the model drawn from the panorama's place matches the photograph's bands with 3.3 m. */
export const STOREY = 3.3, UPPER = 4;
/** The roof behind the parapet, and the parapet's top: panorama 11 reads the top of the north face at 18.6 m (the
 * north-east corner, +37.8 degrees at 21.9 m), 19.0 m (its middle) and 19.4 m (the north-west corner, +32.1
 * degrees at 28.3 m); the east wing behind the entrance reads 20.7 m at 40 m. The model seen from panorama 11's
 * place matches the photograph with the parapet's top at 18.9 m. */
export const ROOF = GROUND + UPPER * STOREY; // 18.2
export const TOP = 18.9;
/** The floors of the upper storeys. */
export const FLOORS = Array.from({ length: UPPER }, (_, k) => GROUND + k * STOREY);
/** The window bands: in each storey from its floor + SILL to its floor + HEAD; brick between. The ground storey's
 * band (north, west and east faces) from 1.2 to 4.0 m over a brick plinth. Panorama 11 and 88: the bands are a
 * little taller than the brick between them. */
export const SILL = 0.9, HEAD = 2.9;
export const BANDS = [[1.2, 4.0], ...FLOORS.map((f) => [f + SILL, f + HEAD])];

/** The wall's depths: the brick's face is the outline; the window wall stands CORE behind it; the louvres' bars
 * between. */
export const CORE = 0.45;
/** The south face's ground storey: the glass wall stands this far behind the brick over it (panorama 88). */
export const UNDER = 2.4;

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

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];

/** The entrance: a dark block in the inner corner, in front of the east wing's north face and against the west
 * wing's east face, two storeys of fins under a band (panorama 11, which reads its top at about 9.5 to 10.5 m and its
 * front 165 to 181 degrees from the panorama). The outline leaves it out; it is drawn standing out of it by
 * PORCH.depth, PORCH.width along the east wing, both read from panorama 11 at about 34 m. Its plan goes 0.3 m into
 * both wings, so that its sides do not lie in their walls. */
export const PORCH = (() => {
  const f = WALL.northE; // from EN to IN: t points west, n north
  const width = 9.0, depth = 4.5, into = 0.3;
  const c = at(IN, f, into, -into);
  const plan = orient([c, at(c, f, -(width + into), 0), at(c, f, -(width + into), depth + into), at(c, f, 0, depth + into)]);
  return { plan, width, depth, top: 10.4, band: 8.6, door: 3.4 };
})();
