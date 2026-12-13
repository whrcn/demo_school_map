// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187964911), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [96.6, -790.9];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 国际学院 (WAY-187964911); the map's block is 18 m high (osm-levels, not measured)
  "WAY-187964911": { outer: [[-14.2, -43.1], [-27.6, -40.8], [-16.3, 25.2], [47.1, 14.4], [44.9, 1.5], [-5.1, 10.0]], holes: [], mapHeight: 18 },
};

/** The L: a west wing running north and south, and a south wing running east from its south end. Its corners:
 * the west wing's north-east (NE) and north-west (NW) corners, the south-west corner (SW), the south wing's
 * south-east (SE) and north-east (EN) corners, and the inner corner of the court (IN). */
export const RING = RINGS["WAY-187964911"].outer;
export const [NE, NW, SW, SE, EN, IN] = RING;

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
const wall = (p, q) => ({ p, q, ...frameOf(p, q) });

/** The south wing is tall from the west wing to SPLIT metres east of the south-west corner, and low (two
 * storeys) from there to its east end. Panorama 88 (in the court) sees the tall north face end about 33 m east of
 * the centre; panorama 23 (south-east, its place uncertain by some metres) sees the tall part's south face end
 * about 36 to 40 m east. The cut is square to the wing. */
export const SPLIT = 51.5;
const south = frameOf(SW, SE);
/** The cut's two ends: on the south face (CS) and on the court's north face (CN). The wing is 13.1 m deep. */
export const CS = at(SW, south, SPLIT, 0);
export const CN = at(SW, south, SPLIT, (IN[0] - SW[0]) * south.n[0] + (IN[1] - SW[1]) * south.n[1]);

/** The tall part's plan and the low part's, both anticlockwise on the map. */
export const TALL = orient([NE, NW, SW, CS, CN, IN]);
export const LOW = orient([CS, SE, EN, CN]);

/** The walls, each from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const WALL = {
  north: wall(NE, NW), // the west wing's north end (panoramas 2, 11, 26)
  west: wall(NW, SW), // the main front, on the road (panorama 77, 26)
  south: wall(SW, CS), // the tall part's south face (panorama 23)
  cut: wall(CS, CN), // the tall part's east end, over the low part (panorama 23)
  court: wall(CN, IN), // the south wing's north face, on the court (panorama 88)
  inner: wall(IN, NE), // the west wing's east face, on the court (panorama 88, far)
  lowSouth: wall(CS, SE), // the low part (panoramas 23, 88)
  lowEast: wall(SE, EN),
  lowNorth: wall(EN, CN),
};

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (-23.05, -3.53): the map's ground under the outline is
 * level with the door's at the lowest and 1.2 m above it at the highest, so FOOT is at most -1.0. */
export const FOOT = -1.0;
/** The ground floor stands three steps over the forecourt (panorama 77). */
export const FLOOR = 0.45;
/** Five storeys. The two lowest are the red brick podium on the west front, the north end and the court (panoramas
 * 77, 26, 88): a ground storey of louvred windows, a tall red band over it, then a dark glass strip set back under
 * the three grey storeys over it. Panorama 77 (15.9 m from the west front on the plan) reads the red band's top at
 * +17.3 degrees (6.6 m) and the grey's underside at +24.1 degrees (8.7 m); panorama 26 (35.7 m from the
 * north-west corner) reads them at 6.3 and 7.7 m (its foot taken 0.8 m over its own ground, as the map's ground
 * rises there). The map's own block (18 m from five levels in OpenStreetMap) agrees on five storeys. */
export const PODIUM = 6.4, UPPER = 8.5;
/** The floors: two podium storeys, then three of 4.15 m. Over the entrance panorama 77 reads the grey storeys'
 * window bands at 10.0-12.4, 14.2-17.1 and 18.5-21.0 m; panorama 26 at the north-west corner 10.3-13.0,
 * 14.3-17.4 and 18.0-20.6 m; panorama 2 (about 85 m north) sees the same three bands on the north end. */
export const FLOORS = [FLOOR, 4.6, 9.1, 13.25, 17.4];
/** The top of the parapet, a tall plain band over the top storey's windows: panorama 77 reads it at +54.6 degrees
 * over the entrance (24 m at 15.9 m), panorama 26 at +31.2 degrees over the north-west corner (22.4 m), panorama 2
 * at +14.8 degrees over the north end (21 to 25 m at 80 to 88 m, the map's ground some 2 m lower there). The
 * roof's slab stands under it, at the top storey's ceiling. */
export const TOP = 23.4, ROOF = 21.9;
/** The low part: two storeys of grey brick (panorama 23, close by; panorama 88 sees its top about 7.5 m up). */
export const LOW_FLOORS = [FLOOR, 4.25];
export const LOW_TOP = 8.4, LOW_ROOF = 8.0;

/** The glazing: in each storey a band from its floor + SILL to its floor + HEAD, the brick spandrels between
 * (panoramas 77 and 26: bands about 2.6 m tall, spandrels about 1.5 m); one projecting pier a bay of about
 * BAY (the same view: piers about 4.8 m apart, read at about 1.4 cm a pixel). The ground storey's sill is lower. */
export const SILL = 0.9, HEAD = 3.5, BAY = 4.7;

/** The depths: the grey brick from the outline back to TAUPE_BACK, the red brick's face RED_OUT proud of the outline
 * and its back at RED_BACK; the glass of the windows CORE behind the outline; the podium's dark glass strip RECESS
 * behind it. */
export const TAUPE_BACK = -0.52, RED_OUT = 0.03, RED_BACK = -0.45, CORE = 0.38, RECESS = 1.6;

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

/** The podium's north-west corner is rounded (panorama 26's close view: its red band and louvres curve round
 * it, under the sharp corner of the grey storeys), with radius ROUND about a centre ROUND in from both walls.
 * The other corners of the podium are not seen close enough to tell, and are drawn square. */
export const ROUND = 3.0;
const north = frameOf(NE, NW), west = frameOf(NW, SW);
export const ROUND_CENTRE = at(NW, west, ROUND, -ROUND);
/** Points on the rounded corner at radius r about its centre, from the north wall's side to the west wall's. */
export function roundCorner(r, n = 8) {
  const a0 = Math.atan2(north.n[1], north.n[0]);
  let a1 = Math.atan2(west.n[1], west.n[0]);
  while (a1 < a0) a1 += 2 * Math.PI;
  if (a1 - a0 > Math.PI) a1 -= 2 * Math.PI;
  return Array.from({ length: n + 1 }, (_, k) => {
    const a = a0 + ((a1 - a0) * k) / n;
    return [ROUND_CENTRE[0] + r * Math.cos(a), ROUND_CENTRE[1] + r * Math.sin(a)];
  });
}

/** The main entrance on the west front: its middle ENTRY.s metres from the north-west corner, where the
 * perpendicular from panorama 77 meets the wall (the entrance stands straight ahead of it, bearings 67 to 93
 * degrees); a recess ENTRY.w wide and ENTRY.depth deep under the red band, three steps across its front. */
export const ENTRY = { s: 37.5, w: 8.2, depth: 2.6, head: 4.1, side: [42.4, 44.6] };
