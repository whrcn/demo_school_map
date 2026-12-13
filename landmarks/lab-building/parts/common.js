// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. Panoramas are named by their number in the pack (REFS/packs/lab-building).
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-99814403), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-31.9, -783.7];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 基础实验楼 (WAY-99814403); the map's block is 18 m high (osm-levels, not measured)
  "WAY-99814403": { outer: [[-137.1, -1.1], [-135.2, 10.4], [-64.3, -0.7], [-63.0, 7.5], [44.0, -9.3], [47.7, 14.0], [11.9, 19.6], [15.3, 41.2], [73.2, 32.1], [63.0, -32.5]], holes: [], mapHeight: 18 },
  // B: 基础实验楼 (WAY-99814407); the map's block is 18 m high (osm-levels, not measured)
  "WAY-99814407": { outer: [[-231.5, 13.9], [-212.8, 61.4], [-204.9, 78.1], [-14.2, 46.3], [-17.7, 25.4], [-195.7, 53.7], [-198.9, 30.6], [-162.3, 25.3], [-165.2, 4.0]], holes: [], mapHeight: 18 },
  // C: 基础实验楼 (WAY-608727876); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727876": { outer: [[-175.3, 27.2], [-171.8, 49.8], [-163.4, 48.5], [-166.9, 25.9]], holes: [], mapHeight: 18 },
  // D: 基础实验楼 (WAY-608727877); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727877": { outer: [[-31.7, 2.6], [-27.8, 27.0], [-23.6, 26.3], [-27.8, 2.0]], holes: [], mapHeight: 18 },
  // E: 基础实验楼 (WAY-608727878); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727878": { outer: [[-130.6, 9.7], [-125.3, 42.6], [-121.0, 41.7], [-126.3, 9.1]], holes: [], mapHeight: 18 },
  // F: 基础实验楼 (WAY-608727879); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727879": { outer: [[10.3, -4.0], [13.9, 19.3], [28.0, 17.0], [24.4, -6.2]], holes: [], mapHeight: 18 },
  // G: 基础实验楼 (WAY-608727880); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727880": { outer: [[-64.3, -0.7], [-126.3, 9.1], [-121.0, 41.7], [-92.2, 37.0], [-96.2, 12.7], [-63.0, 7.5]], holes: [], mapHeight: 18 },
  // H: 基础实验楼 (WAY-608727881); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727881": { outer: [[-63.0, 7.5], [-59.1, 32.0], [-27.8, 27.0], [-31.7, 2.6]], holes: [], mapHeight: 18 },
};

/** What each outline is, as the panoramas show it. A: the long north wing (12 m deep, from x -137 to 63) and the
 * east building round its court. B: the south wing (22 m deep) and the west block. C, D, E: open bridges of three
 * walkways between the two wings (D: panorama 46; E: panoramas 34, 47, 25; C: seen by none, drawn like them).
 * F: the low entrance hall in the east building's court (panorama 46). G, H: decks one storey high, the floor of
 * the raised court (panoramas 47, 25 stand on G; H is reached by the wide stair under D, panorama 46). The sunken
 * garden between G and H is in no outline. */
const R = (id) => RINGS[id].outer;
export const A = R("WAY-99814403"), B = R("WAY-99814407"), C = R("WAY-608727876"), D = R("WAY-608727877"),
  E = R("WAY-608727878"), F = R("WAY-608727879"), G = R("WAY-608727880"), H = R("WAY-608727881");

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. `pack.py ground`
 * at the door (hall F's entrance, x 12.3, z 9.0): the ground under the outlines is 2.7 m below the door's
 * at the lowest (bridge E, deck G) and 2.2 m above it at the highest (the east building's south-east corner). */
export const FOOT = -3.5;
/** One storey. Panorama 46, 25 m from the east end of the south wing (elevation of the window rows +5, +15, +23,
 * +31, +37 degrees): rows 4.1 to 4.4 m apart. Panorama 26, 29 m from the north-east corner: rows 4.2 m apart. */
export const STOREY = 4.2;
/** Five storeys: counted in panoramas 46 (the south wing's east end), 26 (the north-east corner: two in the
 * recessed base, three above) and 47, 25 (the court: the deck storey and three more over the street storey). */
export const LEVELS = 5;
/** The roof behind the parapet, and the parapet's top. Panorama 26: the north-east corner's top at +36 degrees
 * or more, 28.9 m away (22.6 m less the phone's error); the north face 32.8 m off at +28 to +30 degrees (19 to
 * 20.5 m). Five storeys of 4.2 m and a parapet of 1 m: 22 m. */
export const EAVES = LEVELS * STOREY, TOP = EAVES + 1.0;
/** The decks G and H: the floor of the second storey (panorama 47: the garden lies about one storey below the
 * deck; panorama 46: the wide stair under bridge D climbs about 4 m). */
export const DECK = STOREY;
/** The low entrance halls (F, and the east end of B's west block): two storeys of glass between square piers, a
 * deep band over them, a glazed row, a roof terrace behind a glass railing, sky over them. Panorama 34 at about
 * 20 m from the west hall: the band's foot at +20 degrees (8.9 m), the glazed row's top at +31 degrees (13.5 m);
 * panorama 46, about 15 m from F (its place is a phone's): the same rows. */
export const HALL = { glass: 2 * STOREY - 0.1, band: 2 * STOREY + 1.4, row: 3 * STOREY, top: 3 * STOREY + 0.4 };

// ---- the faces' rule (all estimated from panoramas 47, 25, 46, 34) ----------------------------------------
/** The bay: a wide window over a red panel, a narrow brick pier, a tall slit window, brick (panoramas 47, 25). */
export const BAY = 3.9, WIDE = 2.3, MID = 0.6, SLIT = 0.5;
/** In each storey: the opening's sill and head above its floor; the red panel's height under the wide window. */
export const SILL = 0.7, HEAD = 3.3, RED = 0.8;
/** How deep the brick face is (its boxes), and the setback of the core behind it. */
export const SKIN = 0.5, CORE = 0.45;

// ---- helpers ------------------------------------------------------------------------------------------
/** The point on the line through p and q at x (or, with `onZ`, at z). */
export function at(p, q, v, onZ = false) {
  const a = onZ ? 1 : 0, f = (v - p[a]) / (q[a] - p[a]);
  return [p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])];
}
/** A wall from p to q with its frame. */
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
/** The stretch a to b less the stretches in `holes`: what is left, in order. */
export function cut(a, b, holes) {
  let out = [[a, b]];
  for (const [h0, h1] of holes) {
    out = out.flatMap(([x0, x1]) => (h1 <= x0 || h0 >= x1 ? [[x0, x1]] : [[x0, Math.min(x1, h0)], [Math.max(x0, h1), x1]].filter(([p, q]) => q - p > 1e-6)));
  }
  return out;
}
/** A closed plan with each side k moved inward by d[k] (0 keeps it): each point where its two moved sides meet. */
export function insetSides(plan, d) {
  const n = plan.length, side = (k) => {
    const p = plan[k], q = plan[(k + 1) % n], f = frameOf(p, q), m = d[k] ?? 0;
    return { p: [p[0] - f.n[0] * m, p[1] - f.n[1] * m], t: f.t };
  };
  return plan.map((_, k) => {
    const a = side((k + n - 1) % n), c = side(k);
    const den = a.t[0] * c.t[1] - a.t[1] * c.t[0];
    if (Math.abs(den) < 1e-9) return c.p;
    const u = ((c.p[0] - a.p[0]) * c.t[1] - (c.p[1] - a.p[1]) * c.t[0]) / den;
    return [a.p[0] + u * a.t[0], a.p[1] + u * a.t[1]];
  });
}

// ---- the wings cut into pieces -------------------------------------------------------------------------
/** A cut at x 10 between the north wing and the east building, whose base is recessed (panorama 26). */
export const XE = 10;
const AN = at(A[9], A[0], XE), AS = at(A[3], A[4], XE);
/** The north wing, west of the cut, and the east building, east of it (both anticlockwise on the map). */
export const A_WEST = [A[0], A[1], A[2], A[3], AS, AN];
export const A_EAST = [AS, A[4], A[5], A[6], A[7], A[8], A[9], AN];
/** The east building's base: two storeys, its east face and north face set back (panorama 26: the soffit at
 * +12.5 degrees, 28.9 m off: 8 m; the recessed wall glazed behind piers). */
export const RECESS = 3.0, BASE = 2 * STOREY;
export const A_EAST_BASE = insetSides(A_EAST, [0, 0, 0, 0, 0, RECESS, RECESS, 0]);

/** B's west block has a low entrance hall on its east face (panorama 34, bearing 270): the hall reaches 13.5 m
 * in from the face; west of x -177 the block stands full height. */
export const XH = -177;
const BPn = at(B[8], B[0], XH), BPs = at(B[6], B[7], XH), BQs = at(B[2], B[3], XH), BQn = at(B[4], B[5], XH);
export const B_WEST = [B[0], B[1], B[2], BQs, BQn, B[5], B[6], BPs, BPn];
export const B_EAST = [BQs, B[3], B[4], BQn];
export const B_HALL = [BPs, B[7], B[8], BPn];
