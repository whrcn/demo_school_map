// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, inset, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-8460599), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-497.5, 124];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 化学化工学院 (RELATION-8460599); the map's block is 21.6 m high (osm-levels, not measured)
  "RELATION-8460599": { outer: [[-34.4, -52.5], [-1.2, 57.3], [35.0, 46.5], [16.1, -16.1], [-5.1, -9.8], [-11.6, -31.1], [8.7, -37.1], [0.8, -63.1]], holes: [[[-4.5, 4.4], [1.4, 24.3], [17.9, 19.5], [12.1, -0.4]]], mapHeight: 21.6 },
  // B: 化学化工学院 (RELATION-9602132); the map's block is 21.6 m high (osm-levels, not measured)
  "RELATION-9602132": { outer: [[-131.5, -24.7], [-113.1, 38.0], [-64.8, 24.0], [-59.2, 42.9], [-107.4, 56.9], [-99.2, 85.1], [-36.9, 67.0], [-69.0, -42.8]], holes: [[[-108.5, -2.7], [-102.6, 18.1], [-69.4, 8.7], [-75.3, -12.0]]], mapHeight: 21.6 },
  // C: 化学化工学院 (WAY-609088088); the map's block is 21.6 m high (osm-levels, not measured)
  "WAY-609088088": { outer: [[32.4, -19.7], [40.2, 6.5], [46.4, 4.7], [49.9, 16.2], [73.9, 9.1], [62.5, -28.6]], holes: [], mapHeight: 21.6 },
  // D: 化学化工学院 (WAY-609088090); the map's block is 21.6 m high (osm-levels, not measured)
  "WAY-609088090": { outer: [[33.0, 16.2], [26.6, 17.9], [30.1, 30.0], [36.4, 28.2]], holes: [], mapHeight: 21.6 },
  // E: 化学化工学院 (WAY-609088092); the map's block is 21.6 m high (osm-levels, not measured)
  "WAY-609088092": { outer: [[18.7, -7.2], [34.7, -11.7], [33.5, -15.8], [17.5, -11.3]], holes: [], mapHeight: 21.6 },
};

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
/** A wall from p to q with its frame. */
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
/** The walls of a closed plan, in order. */
export const ringWalls = (ring) => ring.map((p, k) => wall(p, ring[(k + 1) % ring.length]));

/** The two courtyard blocks (A east, B west) and the small parts east of A: C (the terracotta block), D (the stair
 * tower on A's east face), E (the link from A to C). Outer rings anticlockwise; each court's ring clockwise, so
 * that its walls' outward side is the court. */
export const A = orient(RINGS["RELATION-8460599"].outer);
export const B = orient(RINGS["RELATION-9602132"].outer);
export const A_COURT = [...orient(RINGS["RELATION-8460599"].holes[0])].reverse();
export const B_COURT = [...orient(RINGS["RELATION-9602132"].holes[0])].reverse();
export const C = orient(RINGS["WAY-609088088"].outer);
export const D = orient(RINGS["WAY-609088090"].outer);
export const E = orient(RINGS["WAY-609088092"].outer);

/** The span [s0, s1] along a wall that another plan moved in by d covers: where the wall's back meets its
 * neighbours' backs (a convex corner shortens it, a concave one lengthens it). */
export function backSpan(ring, k, d) {
  const inner = inset(ring, d), w = wall(ring[k], ring[(k + 1) % ring.length]);
  const along = (p) => (p[0] - w.p[0]) * w.t[0] + (p[1] - w.p[1]) * w.t[1];
  return [along(inner[k]), along(inner[(k + 1) % ring.length])];
}

/** The stretches of [a, b] outside the gaps [[g0, g1], ...]. */
export function free(a, b, gaps = []) {
  let out = [[a, b]];
  for (const [g0, g1] of gaps) out = out.flatMap(([p, q]) => (g1 <= p || g0 >= q ? [[p, q]] : [[p, Math.min(q, g0)], [Math.max(p, g1), q]].filter(([u, v]) => v - u > 0.01)));
  return out;
}

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (24.6, 51.7): the map's ground under every outline is
 * at or below the door's (down to -8.4 m under B's court, SRTM's coarse slope), so FOOT is at most -9.0. */
export const FOOT = -9.0;

/** The loggia blocks A and B (panorama 10, 40 to 50 m south of their south fronts; panorama 37, south-west of B):
 * a base of two storeys behind a colonnade of dark stone piers, a pale fascia over it, then three storeys of
 * loggias framed by terracotta piers and pale floor bands, then a tall dark grey band round the roof with small
 * slits. Panorama 10 reads, over A's south front at bearing 20 degrees, the colonnade's soffit at +12.1, the
 * floor bands' tops at +13.6, +19.1 and +24.4 and the roof band at +29.9 degrees, the dark band's top at +32.2.
 * The bands' steps (tan 0.104 to 0.121 a storey, 0.107 on average) give 4.5 m a storey at 42 m, 4.8 m at the
 * 45 m the plan puts the face at: the panorama's place is uncertain by some metres. Panorama 19, 140 m north of
 * A's north end, sees the dark band's top about 8.9 degrees over the far horizon, some 24 m over the ground there.
 * Between the two, storeys of 4.2 m (a laboratory block's) with the face 39 m off and its foot 1.6 m under the eye
 * turn panorama 10's readings into the heights below, the top about 26.5 m. Panorama 10 sees B's south front the
 * same (bands at +14, +19, +24, +29 degrees at bearing 315, 42 m off on the plan). So: */
export const BASE = 10.0; // the colonnade's soffit (two storeys)
export const MEZZ = 5.0; // the base's upper floor, behind the colonnade
export const FLOORS = [11.1, 15.3, 19.5]; // the loggia storeys' floors (the bands' tops)
export const ROOFSLAB = 24.3; // the top of the roof's pale band
export const TOP = 26.5; // the top of the dark band round the roof

/** The loggias: piers one a bay of about BAY (panorama 10's close cuts: some ten piers along A's 38 m south
 * front); the loggia LOG deep to its back wall (the piers' shadows on it); doors and windows DW wide in each bay. */
export const BAY = 3.8, LOG = 1.9, DW = 1.9;
/** The dark glass of the blocks' cores stands CORE behind the outline (behind the loggias' back walls); on the
 * courts' walls, COURT_CORE behind them. */
export const CORE = 2.25, COURT_CORE = 0.3;

/** The bridge block between B's south-east corner and A's south-west corner (panorama 10, bearings 327 to 14
 * degrees; panorama 19 sees its north face across the court between A and B): OpenStreetMap draws no outline
 * for it. Its south face is set BR_SET back from the line of A's and B's south fronts (which is one line), it is
 * BR_DEPTH deep (estimated: nothing shows its depth), and its ends run into A's and B's cores. An open passage
 * on columns, a storey with small windows set back over it, a pale band, then four storeys of windows in red
 * panels in a pale grid (panorama 10: rows at +13 to +31 degrees, its top level with A's dark band seen 39 m off). */
export const BR_SET = 6, BR_DEPTH = 16;
export const BR_SOFFIT = 9.3, BR_FLOORS = [10.6, 14.4, 18.2, 22.0], BR_ROOF = 25.9, BR_TOP = 26.4;
const B6 = RINGS["RELATION-9602132"].outer[6], B7 = RINGS["RELATION-9602132"].outer[7];
const A0 = RINGS["RELATION-8460599"].outer[0], A1 = RINGS["RELATION-8460599"].outer[1];
/** B's east front (B6 to B7) and A's west front (A0 to A1), which the bridge joins. */
export const B_EAST = wall(B6, B7), A_WEST = wall(A0, A1);
/** A point of the bridge: k metres north of the south fronts' line, on B's side (e = "B") or A's, `into` metres
 * into that block's face. */
const side = (e, k, into) => (e === "B" ? at(B6, B_EAST, k, -into) : at(A1, A_WEST, -k, -into));
/** The bridge's plan from depth k0 to k1 behind the line, anticlockwise on the map. */
export const bridgePlan = (k0, k1, into = CORE + 0.1) => orient([side("B", k0, into), side("A", k0, into), side("A", k1, into), side("B", k1, into)]);
/** The stretches of B's east front and A's west front the bridge covers, along each wall. */
export const B_GAP = [BR_SET - 0.05, BR_SET + BR_DEPTH + 0.05];
export const A_GAP = [A_WEST.l - BR_SET - BR_DEPTH - 0.05, A_WEST.l - BR_SET + 0.05];

/** C, the terracotta block east of A (the panoramas from the garden north-east of it, 18 and 75, show a tall
 * terracotta box with few windows over a dark glazed ground storey): its top estimated at C_TOP from those
 * views, where it stands a storey or more under A's dark band; panorama 19, some 180 m north of it, sees its top
 * about 5.3 degrees over the far horizon, some 18 m over its ground. E, the link from A to C, as high (nothing shows
 * it). D, the stair tower on A's east front (panorama 38, 120 m south-east: a pale shaft a few metres over A's
 * roof, a glass strip in it, an open top; panorama 19, some 220 m north, sees its top about 7.7 degrees over the
 * far horizon, some 31 m up): D_TOP. */
export const C_GROUND = 5.0, C_TOP = 18.5, D_TOP = 30.6;

/** The main entrance, in A's south front, ENTRY metres from its south-west corner (A1): panorama 10 sees the two
 * stone lions by its door at bearings 33 to 38 degrees, 21 to 26 m along the front (as the bearings of the front's
 * ends are fitted); a close view (panorama 53) the glass doors between two of the colonnade's piers, under the
 * fascia. The middle of the bay between the piers nearest that. */
export const A_SOUTH = wall(A1, RINGS["RELATION-8460599"].outer[2]);
export const ENTRY = { s: 26.3, w: 6.2 };
