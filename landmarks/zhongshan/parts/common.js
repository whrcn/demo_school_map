// Zhongshan Building (中山楼), Gulou campus: its outline, its frame and its sizes.
// Frame of the map: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nanjing has no LiDAR that anyone can open: the plan is OpenStreetMap's outline, and every height here is
// estimated. Each size says what it was read from:
//   111   Commons photograph 111 (Zhongshan Building ... 01 2012-11): the south front and the east side with the
//         porch, from the south-east, about 12 m off. The fullest view: the order of four columns, the
//         pediment, the wing standing back, the porch and its steps, the dark plinth.
//   112   Commons photograph 112 (... 02 2012-11): the south front, more square on, from further west.
//   109   Commons photograph 109 (... 2012-04): the same faces in scaffolding, before the plinth was painted
//         dark; the red sheet roof behind the pediment.
//   wp    en.wikipedia, Sun Yat-sen House (Nanjing): in the South Garden of the Gulou campus; on Nanjing's
//         lists of historic buildings (2006, 2010). No storeys, year or architect are given.
// Which way the front faces is not known from any reference: the photographs show no landmark that fixes it.
// It is drawn facing south, the long side of the outline, as the houses of the South Garden mostly do.
import * as THREE from "three";
import { frameOf, wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-101178673), map metres east and north of
 * the campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16735, -7113.7];

/** OpenStreetMap's outline (© OpenStreetMap contributors, ODbL) in the model's frame, anticlockwise on the map:
 * A0 north-west, A1 south-west, A2 south-east, A3 north-east. */
export const RINGS = {
  // A: 中山楼 (WAY-101178673); the map's block is 6.5 m high (estimated, not measured)
  "WAY-101178673": { outer: [[-5.5, -2.5], [-5.1, 3.3], [5.5, 2.5], [5.1, -3.2]], holes: [], mapHeight: 6.5 },
};
const RING = RINGS["WAY-101178673"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
// The outline is a rectangle to within 4 cm. The parts are drawn in a frame square to it: u along the south
// side from its west end (A1) to the east, w to the south (w <= 0 is inside), y up. LOCAL turns that frame
// into the map's (the Builder applies it to everything, model.js).
const F = frameOf(RING[1], RING[2]);
export const LENGTH = F.l;                                        // 10.63 m, the south side
export const DEPTH = (RING[1][0] - RING[0][0]) * F.n[0] + (RING[1][1] - RING[0][1]) * F.n[1]; // 5.81 m
export const LOCAL = new THREE.Matrix4()
  .makeBasis(new THREE.Vector3(F.t[0], 0, F.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(F.n[0], 0, F.n[1]))
  .setPosition(RING[1][0], 0, RING[1][1]);
/** The map point [x, z] of the frame's point (u, w). */
export const toMap = (u, w) => [RING[1][0] + u * F.t[0] + w * F.n[0], RING[1][1] + u * F.t[1] + w * F.n[1]];

// ---- the plan in that frame ---------------------------------------------------------------------------------
/** The front block, under the pediment: three bays between four giant columns (111, 112). 112, the most square
 * on: the front between the corner columns is about as wide as the columns are tall (6.65 m); with the corner
 * columns' half-widths, about 7.2 m. */
export const UF = 7.2;
/** The wing's east wall. 111 and 112: the wing's south face is about a third of the front block's (110 px to 350
 * px in 111), about 2.5 m. So the walls end about 1 m short of the outline's east side, which the porch fills:
 * the outline is coarse there (the porch's flat top seen from above, most likely). */
export const EAST = UF + 2.5;
/** The wing east of it stands back from the front block's face (111, 112: the front block's east side shows
 * one narrow window a floor in its return; by its window, about 1.5 m). */
export const SB = 1.5;
/** The walls' plan (u, w), anticlockwise on the map: an L, the front block standing forward of the wing. The
 * outline is a plain rectangle: the step in the south front is drawn inside it, and the east wall stands about
 * 0.9 m inside the outline's east side (EAST). */
export const PLAN = [[0, 0], [UF, 0], [UF, -SB], [EAST, -SB], [EAST, -DEPTH], [UF, -DEPTH], [0, -DEPTH]];
/** 0 the south front of the front block, 1 its return, 2 the wing's south face, 3 the east side (the porch),
 * 4 the wing's north face, 5 the front block's north face, 6 the west side. */
export const WALLS = wallsOf(PLAN);

// ---- heights above the ground at the door; all estimated ------------------------------------------------------
/** The walls go down to here. pack.py ground: the map's ground under the outline is 0.3 m below to 0.2 m above
 * the door's; FOOT at most -1.0. */
export const FOOT = -1.0;
/** The dark plinth's top (111, 112: a dark grey band about a sixth of the column's height, so about 0.9 m;
 * the porch's platform beside it is reached by five steps). */
export const PLINTH = 0.9;
/** The ground floor's level: the porch's platform and the door's sill (111: five steps of about 0.19 m). */
export const FLOOR = 0.95;
/** The upper floor's level (two storeys of about 3.6 m, a house's; 111 and 112 count two rows of windows). */
export const FLOOR1 = FLOOR + 3.6;
/** The windows' rows, [sill, head]. 111, by scale from the column (0.95 to 7.6 m): the ground windows' sills
 * about 1.05 m over the plinth, their heads 2.9 m; the upper ones 4.55 and 6.3 m over it. */
export const ROWS = [[2.0, 3.85], [5.45, 7.25]];
/** The giant columns (111, 112): their shafts from the plinth to the capitals under the entablature, about
 * 0.55 m across against a bay of about 2.1 m. */
export const COL = { r: 0.26, top: 7.6, w: 0.05, us: [0.3, 0.3 + (UF - 0.6) / 3, 0.3 + (2 * (UF - 0.6)) / 3, UF - 0.3] };
/** The entablature over the columns, and the cornice on it (111: about 0.5 m and 0.2 m). */
export const FRIEZE = [7.6, 8.1];
export const CORNICE = [8.1, 8.32];
/** The front block's roof: a pitched roof of red sheet whose south end is the pediment (111, 112: the pediment
 * rises about 2.1 m over the cornice on a front of about 7 m, near 28 degrees). */
export const EAVE = 8.36, RIDGE = 10.5, OVER = 0.55, ROOF_T = 0.12;
/** The wing: its walls end lower, its cornice at about the columns' capitals (111: the wing's cornice runs
 * level with the capitals, under the front block's entablature), under a hipped roof. */
export const WING_TOP = 7.7, WING_CORNICE = [7.7, 7.88], WING_EAVE = 7.95, WING_RISE = 1.4;
/** The small gabled attic on the wing's roof (111, 109), its gable to the east: about 1.8 m wide, its eave about
 * 1.4 m over the wing's, its ridge 0.6 m higher, its gable about 0.8 m back from the wing's east wall. */
export const DORMER = { u0: 7.8, u1: 9.4, w0: -4.6, w1: -2.9, eave: 9.35, rise: 0.6 };
/** Wall thickness and the windows' depth in it. */
export const SKIN = 0.35, REVEAL = 0.2;

/** The porch on the east side (111, 109): a platform on four round columns with an arch on each open face, a
 * balcony with a balustrade on its flat top, five steps down to the east. It stands 2.4 m out of the east wall
 * (its first metre inside the outline, the rest beyond it: an entrance's porch). Its width and place along the wall are read from 111 only. */
export const PORCH = { u1: EAST + 2.4, w0: -5.7, w1: -3.3, colR: 0.18, colTop: 3.55, beamTop: 4.4, slabTop: 4.55, rail: 0.95, step: 0.19, tread: 0.3 };

// ---- the openings -------------------------------------------------------------------------------------------
const win = (s, w, rows = [0, 1]) => rows.map((r) => ({ s, w, y0: ROWS[r][0], y1: ROWS[r][1], kind: "window" }));
/** The front block's bays (111, 112): the ground windows narrow and tall, about 1.05 m by 1.9 m; the upper ones
 * wider and lower, about 1.45 m by 1.6 m (112: 75 px against 100 px across, 135 px against 110 px high). */
const front = (s) => [{ s, w: 1.05, y0: ROWS[0][0], y1: ROWS[0][1], kind: "window" }, { s, w: 1.45, y0: 5.6, y1: 7.2, kind: "window" }];
const bay = (k) => (COL.us[k] + COL.us[k + 1]) / 2;
const porchMid = -(PORCH.w0 + PORCH.w1) / 2 - SB;               // along the east wall from its south end
/** Each wall's openings: s (the middle, along the wall), w (width), y0, y1 and kind. */
export const OPENINGS = [
  // 0: three windows a floor, one in each bay (111, 112)
  [0, 1, 2].flatMap((k) => front(bay(k))),
  // 1: the return, one narrow window a floor (111, 112, seen at a slant)
  win(0.75, 0.75),
  // 2: the wing's south face, one window a floor (111, 112, 109)
  win(1.35, 1.1),
  // 3: the east side: a window a floor near its south end (111, 109); the door onto the porch and the one onto
  //    the balcony over it (111: dark behind the porch's columns)
  [...win(0.9, 1.0), { s: porchMid, w: 1.2, y0: FLOOR - 0.03, y1: 3.25, kind: "door" }, { s: porchMid, w: 1.1, y0: FLOOR1 + 0.1, y1: 7.0, kind: "french" }],
  // 4: the wing's north face (no reference): one window a floor, as its south face
  win(EAST - UF - 1.35, 1.1),
  // 5: the front block's north face (no reference): as its south front
  [0, 1, 2].flatMap((k) => front(UF - bay(k))),
  // 6: the west side (no reference): two windows a floor, at the front's spacing
  [DEPTH * 0.25, DEPTH * 0.75].flatMap((s) => front(s)),
];
/** Each wall's top: the front block's walls run up under the cornice, the wing's under its own. */
export const TOPS = [FRIEZE[1], FRIEZE[1], WING_TOP, WING_TOP, WING_TOP, FRIEZE[1], FRIEZE[1]];

// ---- helpers ------------------------------------------------------------------------------------------------
/** A box whose top edge runs from (u0, y0) to (u1, y1) in the u-y plane, `t` thick under that line, from w0 to
 * w1: a roof's slope, a raking cornice. */
export function slope(b, m, [u0, y0], [u1, y1], w0, w1, t) {
  const len = Math.hypot(u1 - u0, y1 - y0);
  const g = new THREE.BoxGeometry(len, t, Math.abs(w1 - w0));
  g.translate(len / 2, -t / 2, (w0 + w1) / 2);
  g.rotateZ(Math.atan2(y1 - y0, u1 - u0));
  g.translate(u0, y0, 0);
  b.add(g, m);
}

/** A flat shape of points (u, y), with holes, raised from w0 to w1. */
export function plate(b, m, pts, w0, w1, holes = []) {
  const s = new THREE.Shape(pts.map(([u, y]) => new THREE.Vector2(u, y)));
  for (const h of holes) s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: w1 - w0, bevelEnabled: false, curveSegments: 16 });
  g.translate(0, 0, w0);
  b.add(g, m);
}

/** A flat shape of points (w, y) on a plane square to u, raised from u0 to u1. */
export function plateU(b, m, pts, u0, u1) {
  const s = new THREE.Shape(pts.map(([w, y]) => new THREE.Vector2(w, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: u1 - u0, bevelEnabled: false, curveSegments: 16 });
  g.rotateY(-Math.PI / 2); // shape x -> w, the extrusion -> -u
  g.translate(u1, 0, 0);
  b.add(g, m);
}

/** A round column standing from y0 to y1 at (u, w). */
export function cylinder(b, m, u, w, r, y0, y1, n = 16) {
  const g = new THREE.CylinderGeometry(r, r, y1 - y0, n);
  g.translate(u, (y0 + y1) / 2, w);
  b.add(g, m);
}
