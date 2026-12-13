// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187956617), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [155.6, 50.8];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 社会学院 (WAY-187956617); the map's block is 10 m high (estimated, not measured)
  "WAY-187956617": { outer: [[-21.4, -33.7], [-30.4, -25.4], [-29.2, 14.5], [46.7, 13.6], [46.7, -2.0], [-13.8, -1.3], [-14.1, -19.1], [-10.8, -22.0]], holes: [], mapHeight: 10 },
  // B: 社会学院 (WAY-1389329107); the map's block is 6.5 m high (estimated, not measured)
  "WAY-1389329107": { outer: [[9.7, -15.1], [19.5, -24.1], [23.8, -19.2], [29.8, -19.2], [29.8, -21.5], [11.4, -41.9], [-2.8, -29.3]], holes: [], mapHeight: 6.5 },
  // C: 社会学院 (WAY-1389329108); the map's block is 10 m high (estimated, not measured)
  "WAY-1389329108": { outer: [[-3.4, -28.7], [11.4, -41.9], [29.8, -21.5], [29.9, -16.3], [46.3, -16.3], [46.3, -27.6], [12.6, -64.8], [-14.1, -40.4]], holes: [], mapHeight: 10 },
};

/** The three outlines, as the pack names their points.
 * A, an L: A0 the north tip of the west wing, A1 its north-west corner, A2 the south-west corner, A3 the south-east
 * corner of the south wing, A4 its north-east corner, A5 the court's corner, A6 and A7 the west wing's inner corners.
 * C, a wing bent in a V round B: C7 the west corner (the entrance, panorama 84), C6 the north tip, C5 and C4 the east
 * end, C3 and C2 the court's corner, C1 the inner tip (over B), C0 the corner beside A's north end.
 * B, the low block in C's V: B6 at C0, B5 at C1, B4 at C2; B0 to B3 its open faces to the court. */
export const RA = RINGS["WAY-187956617"].outer, RB = RINGS["WAY-1389329107"].outer, RC = RINGS["WAY-1389329108"].outer;
export const [A0, A1, A2, A3, A4, A5, A6, A7] = RA;
export const [B0, B1, B2, B3, B4, B5, B6] = RB;
export const [C0, C1, C2, C3, C4, C5, C6, C7] = RC;

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
const wall = (p, q) => ({ p, q, ...frameOf(p, q) });

/** The walls, each from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const WALL = {
  // A
  aNW: wall(A0, A1), // the north tip's north-west face (panorama 84, oblique)
  aW: wall(A1, A2), // the main front, the entrance with the school's name (panorama 60)
  aS: wall(A2, A3), // the south face, 16 m from the School of Government's building (nothing shows it)
  aE: wall(A3, A4), // the south wing's east end (nothing shows it)
  aN: wall(A4, A5), // the south wing's court face (nothing shows it; its east end is behind the link WAY-1389329106)
  aCE: wall(A5, A6), aCN: wall(A6, A7), // the west wing's court faces (nothing shows them)
  aNE: wall(A7, A0), // the north tip's north-east face, onto the passage to C (panorama 84)
  // B
  b0: wall(B0, B1), b1: wall(B1, B2), b2: wall(B2, B3), b6: wall(B6, B0), // its open faces (nothing shows them)
  // C
  cIn1: wall(C0, C1), cIn2: wall(C1, C2), // over B (nothing shows them)
  cCo: wall(C2, C3), // the court's corner, short (nothing shows it)
  cS: wall(C3, C4), // the east end's south face, behind the link WAY-1389329106 (nothing shows it)
  cE: wall(C4, C5), // the east end (nothing shows it)
  cNE: wall(C5, C6), // the north-east face (nothing shows it)
  cNW: wall(C6, C7), // the north-west face along the road, the entrance at its west end (panorama 84, close)
  cSW: wall(C7, C0), // the south-west face onto the passage to A (panorama 84, at its end)
};

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the foot of the portal's steps (-32.7, -11.8) puts the map's ground
 * (SRTM) under the east ends 10.7 m over the door's, which would bury the south wing's east end to its third floor;
 * with y = 0 on the ground at the east ends, the west front would stand 8 m over the map's ground. So the config's
 * `door` is an anchor point under block A at about the middle of the slope, (7.0, 13.0), where the map's ground is
 * about 3 m over the portal's: on the map the west front stands about 3 m up on its base and the east ends are
 * covered by up to about 8 m. FOOT is deeper than that needs. The photographs show the front at the level of its
 * square; the map's ground there is not the building's. */
export const FOOT = -9.5;
/** The ground floor stands over the door's ground (panorama 60: the portal's foot is about 1 m over the square, three
 * or four steps; taken as 0.6 m over the foot of the steps). */
export const GROUND = 0.6;
/** One storey: 4.0 m, a teaching block's. Panorama 84 (C's north-west face at about 14 m on the fitted plan) reads
 * C's first floor at 4.2 to 4.5 m, its top storey's sills at about 9 m and its eaves' soffit at 11.1 m, the fascia's
 * top at 11.7 m; panorama 60 (A's front at about 27 m) reads A's top storey's foot at 11.3 m, its soffit at 14.2 m and
 * the fascia's top at 14.9 m over the portal's foot; panorama 84 reads A's north tip's top storey's foot at 13.1 to
 * 13.8 m. Storeys of 3.6 to 4.4 m: taken as 4.0 m, the soffit 3.2 m over the top floor. */
export const STOREY = 4.0;
/** A: four storeys (panorama 60 counts them on the front: the ground storey behind trees, two of grey brick, the
 * red top storey under the eaves; panorama 84 the same on the north tip). */
export const WING_A = { floors: [0.6, 4.6, 8.6, 12.6], soffit: 15.8, top: 16.5, red: true, bay: 3.5, win: 2.1 };
/** C: three storeys (panorama 84, close: a grey ground storey, a grey first storey, the red top storey). Its
 * eaves stand some 4 m under A's in the same views: one storey less, not a lower ground. */
export const WING_C = { floors: [0.6, 4.6, 8.6], soffit: 11.8, top: 12.5, red: true, bay: 3.35, win: 2.15 };
/** B: nothing shows it. Two storeys of the grey brick, no red storey, under the same eaves (the map's block is 6.5
 * m; a storey and a half is no building's height, so two of the others' storeys are taken). */
export const WING_B = { floors: [0.6, 4.6], soffit: 8.3, top: 9.0, red: false, bay: 3.35, win: 2.15 };

/** The eaves: a flat roof's slab standing EAVE out from the walls all round, its fascia pale grey (panoramas 60
 * and 84: the soffit's depth about a third of the top storey's height). */
export const EAVE = 1.4;

/** The bays of windows (each wing's `bay`, its windows `win` wide): read as parts of a storey, which is what the
 * photographs give without a distance. Panorama 60 on A's front: the windows' centres 0.12 of the distance apart,
 * a storey 0.137 of it, so a bay is 0.88 of a storey, 3.5 m, the windows 0.6 of it. Panorama 84 on C's north-west
 * face: seven windows' centres 0.231 of the distance apart, the storey (window head to window head) 0.275 of it, so a
 * bay is 0.84 of a storey, 3.35 m, the windows 0.65 of it, their glass 0.52 of a storey. B, which nothing shows, as
 * C. The end faces have narrow windows NARROW wide in one or two columns (panorama 84, A's north tip). */
export const NARROW = 1.2;
/** In a grey storey, from its floor (panorama 84, close): a louvred panel from 0.5 to 1.0 m, the glass to 3.1 m,
 * a dark head to 3.45 m, all in a pale grey surround standing a little proud of the brick. */
export const SILL = 0.5, GLASS0 = 1.0, GLASS1 = 3.1, HEAD = 3.45;
/** The red storey: the grey brick goes up to RED_SILL over its floor, a pale band there, then red brick between the
 * windows to the soffit (panoramas 60 and 84). */
export const RED_SILL = 0.5;

/** The brick's depth behind the outline (the walls are drawn as boxes from here to the outline); the core of
 * each block stands CORE behind the outline. */
export const BACK = -1.3, CORE = 1.25;

/** The main entrance on A's west front (panorama 60, 社会学院 in gold over it). The panorama's place, fitted to the
 * front's two ends (bearings 75.6 and 143.0 degrees to the eaves' corners), is 29.2 m from the front, 3 m south of
 * where it is recorded, its heading 7 degrees off. From there: a portal of pale grey stone blocks standing PORTAL.out
 * proud of the brick from s0 to s1 along the front from A1 (14 m wide), 10.2 m tall over its foot (up into the second
 * floor's windows); its opening, in a pale frame 0.6 m wide, glazed and set back, 7.4 m tall. */
export const PORTAL = { s0: 6.5, s1: 20.5, out: 1.2, top: 10.85, open: [10.45, 16.55], frame: 0.6, openTop: 8.0, glass: -1.0 };

/** C's entrance (panorama 84, close): its west corner's ground storey is open, under the first floor, from the
 * corner pier (1 m) RECESS.nw metres along the north-west face and RECESS.sw along the south-west face; glass doors
 * stand RECESS.d back; a grey band runs over the opening. */
export const RECESS = { nw: 10.2, sw: 6.0, pier: 1.0, d: 2.6, top: 4.1 };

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

/** The centres of a wing's bays along a wall from s0 to s1: as many as fit with `margin` of brick beside the first
 * and last windows, centred. */
export function bays(s0, s1, wing, margin = 1.0) {
  const span = s1 - s0 - 2 * margin - wing.win;
  if (span < 0) return [];
  const n = Math.floor(span / wing.bay + 1e-6) + 1;
  const first = (s0 + s1) / 2 - ((n - 1) * wing.bay) / 2;
  return Array.from({ length: n }, (_, i) => first + i * wing.bay);
}
