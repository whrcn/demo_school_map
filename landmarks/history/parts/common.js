// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. One photo sphere shows the main front well: panorama 84 (2018), from the
// forecourt before it (历史学院, 歷史學院 in gold on the gate's board). Panorama 60 shows the south corner from the
// south; panorama 56 shows the north face from the road along it (recorded about 75 m from where it stood).
import { frameOf, prism } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-358289931), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [106, 161.4];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 历史学院 (WAY-358289931); the map's block is 10 m high (estimated, not measured)
  "WAY-358289931": { outer: [[0.5, 52.7], [37.6, 19.6], [44.4, -24.7], [-32.3, -41.9], [-44.0, 8.2], [-34.3, 17.8], [-21.9, 6.1], [-24.0, 3.5], [-19.5, -21.4], [27.5, -9.9], [23.2, 10.4], [1.7, 31.0], [-16.3, 9.5], [-29.6, 23.2]], holes: [], mapHeight: 10 },
};

/** The outline as the pack names its points: four wings, 15 to 19 m deep, round a court that opens to the south-west
 * through a gap 7 m wide (between A5 A6 and A12 A13). A0 the south corner; A0 to A1 the main front, south-east
 * (panorama 84); A1 to A2 the east face; A2 to A3 the north face (panorama 56); A3 to A4 the west face; A4 A5 A6 the
 * west wing's end; A6 to A12 the court's faces; A12 A13 the south wing's end; A13 to A0 the south-west face (panorama
 * 60 shows its end at A0). */
export const OUT = RINGS["WAY-358289931"].outer;

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (w, s, d) => [w.p[0] + w.t[0] * s + w.n[0] * d, w.p[1] + w.t[1] * s + w.n[1] * d];
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
/** The walls in the ring's order: WALLS[k] from OUT[k] to OUT[k + 1]. */
export const WALLS = OUT.map((p, k) => wall(p, OUT[(k + 1) % OUT.length]));
export const FRONT = 0, SOUTHWEST = 13;

/** Where two lines meet, each a point and a direction. */
export function meet(p, u, q, v) {
  const den = u[0] * v[1] - u[1] * v[0];
  if (Math.abs(den) < 1e-9) return q;
  const s = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return [p[0] + u[0] * s, p[1] + u[1] * s];
}

// ---- heights, metres above the forecourt at the foot of the entrance's steps (y = 0); all estimated -------
/** The walls go down to here. The config's `door` is an anchor in the north-east wing, (27, -14), not the entrance:
 * the map's ground (SRTM) rises 8 m from the front to the north-west corner under the outline, and an anchor at the
 * entrance would bury the north wing 8 m deep. At the anchor `pack.py ground` puts the map's ground under the front's
 * ends (A0, A1) 3.0 and 1.7 m below it, under the north-west corner (A3) 5.7 m above it. FOOT is as it prints. */
export const FOOT = -4.0;
/** The ground floor, and the gate's platform: four steps over the forecourt (panorama 84: the doors' foot is 2.6
 * degrees under the level, 21 m away, about 0.65 m over the forecourt). */
export const GROUND = 0.65;
/** Four storeys (panorama 84 counts them on the main front; panorama 56 the same on the north face; panorama 60 at the
 * south corner). Panorama 84, its place fitted to the front (see FIT), reads from 20.5 to 20.8 m: the red band under the
 * second floor 8.9 degrees up (4.9 m), under the third 19.8 degrees (9.1 m), the band at the top storey's foot 29.7 to
 * 31.1 degrees (13.5 to 14.2 m), the eave's fascia 38.1 to 39.4 degrees (17.9 to 18.7 m): storeys of 4.3 m, a teaching
 * block's, and a ground storey of 4.55 m. */
export const FLOORS = [GROUND, 5.2, 9.5, 13.8];
/** The top storey's foot band, its head band, the eave's fascia and the flat roof inside it. Panorama 60 (46.7 m from
 * the south corner on the plan) reads the corner's top 20.5 degrees up, 19.1 m over its own ground and about 18.3 m
 * over the corner's foot: the same within half a metre. */
export const TOP_BAND = [13.8, 14.45], TOP_HEAD = [17.3, 17.95], EAVE = [17.9, 18.7], ROOF = 18.55;
/** The eave's overhang (panorama 60 and 84: a thick pale fascia standing well out from the walls). */
export const EAVE_OUT = 1.2;

/** Panorama 84's place fitted to the front: its horizontal lines are level at bearing 335, the front's ends are at
 * bearings 286 and 27 in the photograph, the gate is centred on 335. The plan's front looks out to 138: the place and heading that fit the three bearings best are (33.3, 50.9),
 * 20.5 m from the front and 13 m from where it is recorded, with the heading reading 19 degrees high. */
export const FIT = { n: 84, at: [33.3, 50.9], headingOff: 19 };

// ---- the walls --------------------------------------------------------------------------------------------
/** The bays (panorama 84: 85 px apart at the front's middle in a cut 99 degrees wide, 20.8 m away, so 3.75 m): broad
 * brick piers PIER wide from the foot to the top storey, between them a bay OPEN wide set back, with in each storey a
 * dark grey grille over the floor, a window, a red band under the next floor. Each face is laid out from its middle,
 * as many bays as fit leaving at least END of plain brick at each end (panorama 84: about 3 m at the front's ends). */
export const OPEN = 2.5, PIER = 1.25, MODULE = OPEN + PIER, END = 1.5;
/** Depths out of the outline (negative: in). The brick's face is the outline; the bays' grey bands stand back to
 * BAND, the red bands just before them, the grilles and the glass further in. */
export const D = { brickBack: -0.9, bayBack: -0.95, band: -0.32, red: -0.28, grille: [-0.58, -0.5], glass: [-0.72, -0.67], frame: [-0.67, -0.6], core: 0.85 };
/** In a storey from floor f to the next floor g (panorama 84, read as parts of the storey from the cut at bearing 312):
 * the grille from f to GRILLE over it, a grey sill, the window to g less HEAD, a grey head, the red band from g less
 * RED[0] to g less RED[1], then the grey band over the floor. */
export const GRILLE = 0.95, SILL = 1.12, HEAD = 0.75, RED = [0.55, 0.12];
/** The top storey (panorama 84): over each brick pier a red pier RED_PIER wide, a little proud of the grey wall, the
 * windows between as wide as the bays below; over the plain ends of the faces a red wall (panorama 60, the south
 * corner). */
export const RED_PIER = 0.8;

/** The main entrance (panorama 84): a gate of the old kind stands before the front's middle four bays, whose ground
 * storey is one glazed wall. SC: its middle along the front (the front's middle: the panorama looks square at it there). */
export const SC = WALLS[FRONT].l / 2;

/** The bays along a wall from s0 to s1: [[a, b], ...], centred, as many as fit with `end` of brick beyond them. */
export function bays(s0, s1, end = END) {
  const n = Math.floor((s1 - s0 - 2 * end + PIER) / MODULE + 1e-6);
  if (n < 1) return [];
  const a0 = (s0 + s1 - (n * MODULE - PIER)) / 2;
  return Array.from({ length: n }, (_, i) => [a0 + i * MODULE, a0 + i * MODULE + OPEN]);
}

/** Where the bays go on each wall (by index in WALLS): the south-west face leaves 8 m of plain brick at its south end
 * (panorama 60: blank from the corner to bearing 12 in the photograph, 8.8 m on the plan). */
export function baysOf(k) {
  const w = WALLS[k];
  if (k === SOUTHWEST) return bays(0, w.l - 8.0);
  return bays(0, w.l);
}

/**
 * A piece of wall k from s0 to s1 along it, d0 to d1 out of it, y0 to y1, as an upright prism: where it reaches an
 * end of the wall it is mitred with the next wall's line at the same depth, so that the corners close.
 */
export function piece(b, k, s0, s1, d0, d1, y0, y1, material) {
  const n = WALLS.length, w = WALLS[k], prev = WALLS[(k + n - 1) % n], next = WALLS[(k + 1) % n];
  const line = (v, d) => [v.p[0] + v.n[0] * d, v.p[1] + v.n[1] * d];
  const start = (d) => (s0 <= 1e-6 ? meet(line(prev, d), prev.t, line(w, d), w.t) : at(w, s0, d));
  const end = (d) => (s1 >= w.l - 1e-6 ? meet(line(w, d), w.t, line(next, d), next.t) : at(w, s1, d));
  prism(b, [start(d1), end(d1), end(d0), start(d0)], y0, y1, material);
}
