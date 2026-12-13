// Former Residence of Pearl S. Buck (赛珍珠故居), Gulou campus: its outline, its frame and its sizes.
// Frame of the map: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nanjing has no LiDAR that anyone can open: the plan is OpenStreetMap's outline, and every height here is
// estimated. The references are Wikimedia Commons photographs, each named by its number in the pack:
//   5, 6  (2012-11, 猫猫的日记本) the entrance front, close and nearly square on: the porch of four brick
//         columns with the balcony on it, the canted dormer over it, two windows each side, the stone base.
//   131   (2016-07) the porch close: the door with its side lights, the columns, the sign 赛珍珠纪念館.
//   4     (2012-11) the entrance front from its south end, the statue before it; round the corner the short
//         south wall with one window and, standing forward of it, the east side of the south wing with a door.
//   3     (2012-11) the entrance front from the south, closer: its south part and the porch.
//   7     (2012-11) the house from the south-west: the south wing's front (two wide windows a storey) and its
//         west side (one wide window a storey), the long west front, the hipped metal roof, three chimneys.
//   103   (2011-01, before the 2012 restoration, rendered cream) the same view as 4: the corners of the south end.
//   105   (2011-01, cream) the west front: its windows, two dormers on its roof, the wing at its south end.
//   2     the plaques on the porch's stone base; 102 a plaque. Neither shows a wall.
// Which way the front faces: east. In 103 and 4, taken looking at the entrance front from its left-hand end,
// the corner of that front turns into a short wall with one window, then an inner corner, then a wall facing
// the same way as the entrance front with a door in it, then an outer corner and a wall with two windows
// facing the camera. Of the outline's sides only its south end has that shape (A6 the corner, A5-A6 the short
// wall, A4-A5 the wing's east side, A3-A4 the wing's front), and only with the entrance on the long east side
// does the south end lie to the left of it. 7 agrees: the wing's front with two wide windows a storey, seen
// from the south-west, beside the long west front.
import * as THREE from "three";
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-156050920), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16989.2, -6928.3];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). A0 north-
 * west, A1 south-west, A2 to A5 the wing on the south end, A6 south-east, A7 north-east. */
export const RINGS = {
  // A: 赛珍珠故居 (WAY-156050920); the map's block is 6.5 m high (estimated, not measured)
  "WAY-156050920": { outer: [[-6.7, -7.3], [-4.9, 7.5], [-2.9, 7.2], [-2.6, 9.3], [3.6, 8.5], [3.4, 6.5], [6.7, 6.1], [4.8, -8.7]], holes: [], mapHeight: 6.5 },
};
const RING = RINGS["WAY-156050920"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
// The outline is square to within 0.1 m, turned about 7 degrees from the map's axes. The parts are drawn in a
// frame square to it: u along the south wall from the south-west corner (A1) toward A6 (east), w to the south
// (w <= 0 is the main block), y up. LOCAL turns that frame into the map's (model.js sets it on the Builder).
const F = frameOf(RING[1], RING[6]);
export const LOCAL = new THREE.Matrix4()
  .makeBasis(new THREE.Vector3(F.t[0], 0, F.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(F.n[0], 0, F.n[1]))
  .setPosition(RING[1][0], 0, RING[1][1]);
/** The map point [x, z] of the frame's point (u, w). */
export const toMap = (u, w) => [RING[1][0] + u * F.t[0] + w * F.n[0], RING[1][1] + u * F.t[1] + w * F.n[1]];

// ---- the plan in that frame (the outline's points, squared) -------------------------------------------------
/** The main block: 11.65 m along the south and north walls, 14.91 m along the east and west ones. */
export const LEN = 11.65, DEPTH = 14.91;
/** The wing on the south end: from 2.04 m to 8.34 m along the south wall, standing 2.04 m out of it. */
export const P0 = 2.04, P1 = 8.34, PD = 2.04;
/** The outline in the frame, anticlockwise on the map: A0 to A7. */
export const PLAN = [[0, -DEPTH], [0, 0], [P0, 0], [P0, PD], [P1, PD], [P1, 0], [LEN, 0], [LEN, -DEPTH]];

// ---- heights above the ground at the door (y = 0); all estimated -------------------------------------------
/** The walls go down to here. pack.py ground at the door: the map's ground under the outline is 0.0 to 0.7 m
 * below the door's; FOOT at most -1.5. */
export const FOOT = -1.5;
// Scale. 5, the entrance front nearly square on: the door with its two side lights is about 200 px wide; taken
// as 2.1 m (131: the middle leaf about 1.05 m, as high as the whole door is wide), that is about 95 px a metre
// on the wall. Over the porch's floor (the door's sill, 910 px): the band between the storeys 370 px (3.9 m),
// the eaves' soffit 670 px (7.05 m); under it the stone base down to the ground 115 px (1.2 m), climbed by
// eight steps. Two storeys of 3.9 m and 3.15 m to the eaves, a house's.
/** The ground floor's level: the porch's floor and the door's sill (5, 6: eight steps of about 0.16 m). */
export const FLOOR = 1.25;
/** The top of the stone base round the house (5, 7: rough grey stone up to about the floor). */
export const PLINTH = 1.2;
/** The middle of the brick band between the storeys (5: 3.9 m over the floor). */
export const BAND = FLOOR + 3.9;
/** The top of the walls, under the eaves (5: 7.05 m over the floor). */
export const EAVE = FLOOR + 7.05;
/** The roof: hipped, of pale grey metal sheet (7), low, about 24 degrees (7: the hips' slopes); its eaves stand
 * out about 0.7 m (5, 6, 7). Its ridge runs north to south over the middle. */
export const PITCH = (24 * Math.PI) / 180, OVER = 0.7;
/** The rows of windows, [sill, head] over the ground (5: the ground floor's 0.8 m to 2.8 m over the floor; 4, 7:
 * the upper ones about 1.7 m tall, their heads about 0.65 m under the eaves). */
export const GROUND = [FLOOR + 0.8, FLOOR + 2.8], UPPER = [FLOOR + 4.7, FLOOR + 6.4];
/** The stair's windows on the west front (105: between the floors' rows, the upper one over the band). */
export const STAIR_LO = [FLOOR + 1.2, FLOOR + 2.4], STAIR_UP = [BAND + 0.2, BAND + 1.8];
/** The louvred vents in the stone base under the ground floor's windows (5, 7). */
export const VENT = [0.3, 0.95];
/** The balcony's floor on the porch: the upper floor's level, just over the band (5, 6). */
export const BALC = BAND + 0.15;
/** Wall thickness, and how deep the windows stand back in it. */
export const SKIN = 0.36, REVEAL = 0.14;

// ---- the porch (5, 6, 131) -------------------------------------------------------------------------------------
/** The door's middle along the east front from its south end (5: 6.8 m from the corner by the scale above; 4
 * and 5 show two windows between them), the porch's width and depth (5, 6: its columns' outer faces about 2.3 times
 * the door's width once their being nearer is allowed for; 4, 6: about 2 m deep). */
export const DOOR_S = 6.6, PORCH_W = 4.4, PORCH_D = 2.0;
/** The porch's columns (131, 6): round, of the same grey brick, about 0.45 m across, on square stone bases with
 * square stone caps; two at each front corner, the back one nearer the door; their caps 3.35 m over the floor
 * under a plain stone beam, the balcony's slab on it. */
export const COL_R = 0.23, COL_TOP = FLOOR + 3.35, BEAM_TOP = BAND - 0.15;

// ---- the walls -------------------------------------------------------------------------------------------------
// Each wall runs from p to q (anticlockwise on the map, so outward is to the right of the way it goes), with
// its openings: s (the middle, along the wall from p), w, y0, y1 and kind: "window" (casements with a transom,
// red frames), "shutter" (closed red louvred shutters), "door", "vent" (a louvre in the stone base), "bdoor"
// (the basement's door in the base). `outer`: whether each end is an outer corner.
const op = (kind, s, w, [y0, y1]) => ({ kind, s, w, y0, y1 });
const pair = (kind, s, w) => [op(kind, s, w, GROUND), op(kind, s, w, UPPER)];
const wall = (name, p, q, open) => ({ name, p, q, open, ...frameOf(p, q) });

export const WALLS = [
  // the west front (7, 105), s from its north end: five bays a storey, the stair's windows in the middle, a door
  // near the north end; red louvred shutters (7)
  wall("west", PLAN[0], PLAN[1], [
    op("shutter", 0.75, 0.6, GROUND), op("door", 1.85, 1.0, [FLOOR, FLOOR + 2.4]), op("shutter", 1.75, 1.0, UPPER),
    ...pair("shutter", 4.3, 1.0), op("shutter", 7.5, 0.7, STAIR_LO), op("shutter", 7.5, 0.8, STAIR_UP),
    ...pair("shutter", 10.0, 1.0), ...pair("shutter", 13.15, 1.0),
    ...[4.3, 10.0, 13.15].map((s) => op("vent", s, 0.9, VENT)),
  ]),
  // the south wall west of the wing (7): one shuttered window a storey
  wall("southW", PLAN[1], PLAN[2], [...pair("shutter", 1.02, 0.9), op("vent", 1.02, 0.8, VENT)]),
  // the wing's west side (7, 105): one wide window a storey, the basement's door in the base under it
  wall("wingW", PLAN[2], PLAN[3], [...pair("window", 1.02, 1.3), op("bdoor", 1.2, 0.6, [0.05, 1.05])]),
  // the wing's front (7, 4): two wide windows a storey
  wall("wingS", PLAN[3], PLAN[4], [1.6, 4.7].flatMap((s) => [...pair("window", s, 1.5), op("vent", s, 1.2, VENT)])),
  // the wing's east side (4, 103): a door at the floor's level up a few steps, a shuttered window over it
  wall("wingE", PLAN[4], PLAN[5], [op("door", 0.95, 1.1, [FLOOR, FLOOR + 2.4]), op("shutter", 0.95, 0.8, UPPER)]),
  // the south wall east of the wing (4, 103): one shuttered window a storey
  wall("southE", PLAN[5], PLAN[6], [...pair("shutter", 1.65, 1.0), op("vent", 1.65, 0.9, VENT)]),
  // the east front, the entrance (5, 6, 4, 3), s from its south end: two windows, the porch, two windows and a
  // shuttered one (5: beyond the downpipe); upstairs shutters, the balcony's door and a narrow shutter beside it
  wall("east", PLAN[6], PLAN[7], [
    op("window", 1.7, 1.0, GROUND), op("window", 3.0, 1.0, GROUND), op("shutter", 2.35, 1.0, UPPER),
    op("door", DOOR_S, 2.1, [FLOOR, FLOOR + 2.5]), op("door", DOOR_S - 0.4, 1.0, [BALC, BALC + 2.25]), op("shutter", DOOR_S + 0.8, 0.7, UPPER),
    op("window", 10.2, 1.0, GROUND), op("window", 11.8, 1.0, GROUND), op("shutter", 11.0, 1.3, UPPER), ...pair("shutter", 13.8, 1.0),
    ...[1.7, 3.0, 10.2, 11.8, 13.8].map((s) => op("vent", s, 0.9, VENT)),
  ]),
  // the north wall (no photograph): three bays a storey by the west front's rule
  wall("north", PLAN[7], PLAN[0], [...[2.5, 5.8, 9.1].flatMap((s) => [...pair("shutter", s, 1.0), op("vent", s, 0.9, VENT)])]),
];
// Each end of each wall: an outer corner (the walls turn outward round it) or an inner one.
for (let k = 0; k < WALLS.length; k++) {
  const a = WALLS[k], prev = WALLS[(k + WALLS.length - 1) % WALLS.length], next = WALLS[(k + 1) % WALLS.length];
  const outer = (f, g) => f.t[0] * g.t[1] - f.t[1] * g.t[0] < 0;
  a.outer = [outer(prev, a), outer(a, next)];
}

/** How far a band along a wall reaches past each end: e at an outer corner, -inner at an inner one. */
export const reach = (f, e, inner = 0) => [f.outer[0] ? -e : inner, f.outer[1] ? f.l + e : f.l - inner];

// ---- helpers ------------------------------------------------------------------------------------------------
/** A wall's frame from p to q (../kit/plan.js, frameOf) with its start p. */
export const faceOf = (p, q) => ({ p, ...frameOf(p, q) });

/** A flat shape of points (s, y) on a wall (frame { p, t, n }), raised from d0 to d1 out of it. */
export function plateOn(b, m, f, pts, d0, d1) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: d1 - d0, bevelEnabled: false });
  g.applyMatrix4(new THREE.Matrix4().makeBasis(
    new THREE.Vector3(f.t[0], 0, f.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.n[0], 0, f.n[1]),
  ).setPosition(f.p[0] + f.n[0] * d0, 0, f.p[1] + f.n[1] * d0));
  b.add(g, m);
}

/** A round solid standing from y0 to y1 at (u, w). */
export function cylinder(b, m, u, w, r, y0, y1, n = 16) {
  const g = new THREE.CylinderGeometry(r, r, y1 - y0, n);
  g.translate(u, (y0 + y1) / 2, w);
  b.add(g, m);
}

/** A wall cut into bands at the openings' sills and heads; in each band, the piers between the openings that
 * cross it: [{ a, b, y0, y1 }]. */
export function pieces(l, openings, y0, y1) {
  const levels = [...new Set([y0, y1, ...openings.flatMap((o) => [o.y0, o.y1])])].filter((y) => y >= y0 && y <= y1).sort((p, q) => p - q);
  const out = [];
  for (let k = 0; k + 1 < levels.length; k++) {
    const [ya, yb] = [levels[k], levels[k + 1]], m = (ya + yb) / 2;
    let a = 0;
    for (const o of openings.filter((o) => o.y0 < m && o.y1 > m).sort((p, q) => p.s - q.s)) {
      out.push({ a, b: o.s - o.w / 2, y0: ya, y1: yb });
      a = o.s + o.w / 2;
    }
    out.push({ a, b: l, y0: ya, y1: yb });
  }
  return out;
}
