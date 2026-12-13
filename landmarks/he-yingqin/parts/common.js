// Former Residence of He Yingqin (何应钦公馆旧址), Gulou campus: its outline, its frame and its sizes.
// Frame of the map: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nanjing has no LiDAR that anyone can open: the plan is OpenStreetMap's outline, and every height here is
// estimated. The references are eight Commons photographs (all by 猫猫的日记本 but 157), each named by number:
//   1     (2010-11) the south front from its west end, close: the gable, four round-headed upper windows, two
//         square ground windows, the door in grey brick, the low east wing and the room with a round end on it.
//   21    (2010-11) the same view, a little further east.
//   28    (2012-04) the south front from the south-west, further off: the whole front, the lean-to arcade at its
//         west end with one big arch in the front, the gable, the low wing with five arched French windows.
//   29    (2012-04) the south front from the south-east, nearly square on: the fullest view of the front.
//   157   (燝凝) the door and the low wing from the south-west, close: the plaques by the door, the French windows.
//   22    (2010-11) the west side from the south-west: the arcade's three arches under a lean-to of blue glazed
//         tiles, the tall narrow gabled block north of it, the small square tower with a blue finial behind.
//   27    (2012-04) the same side from further west, with 树华楼 (WAY-100950704) close on the left.
//   23    (2010-11) the arcade close, from the west.
// Which way the front faces: south. In 22 and 27, taken looking at the arcade, 树华楼's white-tiled blocks
// stand on the left and behind, and the plan has 树华楼 west and north-west of the house: so the camera looks
// east and the arcade faces west, and the front, which runs from the arcade's right-hand corner, faces south.
// The tall spire seen over the left of 22 and 27 (紫峰大厦, north-east of the campus) agrees. The outline agrees
// too: its west side is straight for 9.5 m, as 22 shows the arcade and the gabled block flush, and its long
// south side is straight, as 29 shows the front in one plane.
import * as THREE from "three";
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88779169), map metres east and north of
 * the campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16821, -6963.1];

/** OpenStreetMap's outline (© OpenStreetMap contributors, ODbL) in the model's frame, anticlockwise on the map:
 * A0 north-west, A1 south-west, A2 south-east, A3 north-east, A4 and A5 the notch at the north-west. */
export const RINGS = {
  // A: 何应钦公馆旧址 (WAY-88779169); the map's block is 6.5 m high (estimated, not measured)
  "WAY-88779169": { outer: [[-8.5, -2.9], [-8.1, 6.6], [7.2, 5.9], [6.6, -8.0], [-2.5, -7.6], [-2.3, -3.2]], holes: [], mapHeight: 6.5 },
};
const RING = RINGS["WAY-88779169"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
// The outline is square to within 5 cm. The parts are drawn in a frame square to it: u along the south side
// from its west end (A1) to the east, w to the south (w <= 0 is inside), y up. LOCAL turns that frame into the
// map's (the Builder applies it to everything, model.js). In it the outline is u 0 to 15.33 along the front;
// w 0 to -9.52 west of u = 6.24 and 0 to -13.92 east of it.
const F = frameOf(RING[1], RING[2]);
export const LOCAL = new THREE.Matrix4()
  .makeBasis(new THREE.Vector3(F.t[0], 0, F.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(F.n[0], 0, F.n[1]))
  .setPosition(RING[1][0], 0, RING[1][1]);
/** The map point [x, z] of the frame's point (u, w). */
export const toMap = (u, w) => [RING[1][0] + u * F.t[0] + w * F.n[0], RING[1][1] + u * F.t[1] + w * F.n[1]];

// ---- the plan in that frame ----------------------------------------------------------------------------------
/** The front's length (A1 to A2) and the two depths of the outline. */
export const LEN = 15.33, DEPTH = 9.52, DEPTH_E = 13.92, NOTCH = 6.24;
/** Along the front, west to east (29, nearly square on, taken from in front of the main block's west half; 1
 * and 28 agree): the arcade about a sixth of the front, the gabled main block about 7 m, the low wing with five
 * French windows the rest. 29 by pixels, the far end's smaller scale allowed for: 310, 660 and 540 px of 1510. */
export const ARC_E = 2.6, MAIN_E = 9.6;
/** The arcade's depth along the west side (22: its three-arch front about one and a half times as wide as the
 * gabled block's end north of it; with the 9.5 m of the outline's west side, 4.7 m and 4.8 m). */
export const ARC_N = -4.7;
/** The tall gabled block's ridge runs east from the west side over the middle of its end (22, 27). */
export const A_RIDGE = (ARC_N - DEPTH) / 2;
/** The room on the low wing's roof (29, 1): about 2.7 m wide along the front, standing back about 1.8 m from it,
 * its south-east corner round (1, 29: a quarter circle about 1.2 m across). Its depth to the north is not seen:
 * it is drawn to the wing's back. */
export const U = { u0: MAIN_E, u1: 12.3, front: -1.8, r: 1.2 };
/** The small square tower with a pyramid roof and a blue finial (22, 27, 1): about 2.6 m square (22: a little
 * over half the gabled block's end, seen further off), over the main block's west part where the gabled block
 * meets it. 22: it stands over the west wall above the arcade, its small window at its south end clear of the
 * roofs; 1: its finial shows behind the main block's west part; 27: over the meeting of the two roofs. */
export const TOWER = { u0: 2.8, u1: 5.4, w0: -6.4, w1: -3.8 };
/** The tall gabled block's roof ends to the east in a plain gable over the main block's roof (not seen). */
export const A_END = 4.2;

// ---- heights above the ground at the door; all estimated ----------------------------------------------------
/** The walls go down to here. pack.py ground: the map's ground under the outline is 0.2 m below to 1.5 m above
 * the door's; FOOT at most -1.0. */
export const FOOT = -1.0;
/** The ground floor's level: the door's sill over its three steps (29, 157: three low steps up to a landing). */
export const FLOOR = 0.45;
/** The arcade's floor: two low steps up from the path (23). */
export const ARC_FLOOR = 0.3;
// Scale. 29, the main block's front nearly square on: its eaves (the gable's two feet, 320 and 430 px) stand
// about 600 px over the door's sill (975 px), its apex 745 px, the upper windows' sills 425 px, the door's crown
// 185 px and the wing's parapet 365 px. Two storeys of about 3.5 m, a house's, put the eaves 7.0 m over the
// floor: about 86 px a metre, which makes the door 1.05 m by 2.15 m and the front about 7.7 m (7 m once the far
// end's smaller scale is allowed for). 22 agrees: the gabled block's eaves about 2.1 times the arcade's.
/** The eaves of the main block and of the tall gabled block (both walls run up to here; 29, 22). */
export const EAVE = FLOOR + 6.95;
/** The main block's gable: low, about 23 degrees (28, 29: its two rakes rise about 90 and 200 px over 350 and
 * 310 px), so its apex about 1.5 m over the eaves (29: 745 px over the sill, 8.7 m). */
export const MAIN_APEX = EAVE + 1.5, MAIN_PITCH = Math.atan((MAIN_APEX - EAVE) / ((MAIN_E - ARC_E) / 2));
/** The tall gabled block's gable is steeper (22, 27: about 40 degrees), its apex about 2 m over its eaves. */
export const A_APEX = EAVE + 2.02, A_PITCH = Math.atan((A_APEX - EAVE) / ((ARC_N + DEPTH) / 2));
/** The rows of windows, [sill, head] (29): the upper round-headed windows about 1 m by 1.7 m, their heads just
 * under the eaves; the square ones (22: on the west wall over the arcade); the ground floor's square ones (1). */
export const UP = [5.25, 6.95], UP_SQ = [5.25, 6.85], GROUND = [1.3, 3.2];
/** The door (29, 157: round-headed, in a band of grey brick, the fourth upper window over it). */
export const DOOR = { w: 1.1, y0: FLOOR + 0.02, y1: 2.75 };
/** The low wing's walls end in a plain parapet (29: 365 px over the sill, 4.25 m), the room on it starting at
 * about the upper floor's level. Its roof terrace inside the parapet. */
export const WING_TOP = FLOOR + 4.25, TERRACE = 4.3;
/** The wing's French windows (29, 157): five, round-headed, about 0.85 m wide, from the floor to about 3 m (29:
 * 215 px); over them a row of small openings with dark lattices (29: three wide and one square, at 3.3 m). */
export const FRENCH = [FLOOR + 0.02, 2.95], VENT = [3.6, 3.95];
/** The room on the wing: its walls to about the main block's eaves (29: its eave at the gable's foot), a flat
 * roof with a short skirt of blue tiles round it. */
export const U_TOP = EAVE - 0.2;
/** The arcade (22, 23): arches about 1 m wide rising to about 2.8 m, under a cornice on small blocks at 3.5 m
 * (22: the gabled block's eaves about 2.1 times as high); the lean-to of blue tiles rises at about 20 degrees to
 * the main block's west wall. */
export const ARC_TOP = 3.5, ARC_ROOF_HIGH = 4.42;
/** The low block at the back (22: a low roof north of the gabled block, beyond the outline's notch; the plan
 * holds a part 9 m by 4.4 m there): one storey, hipped, its eaves about 3.9 m. Seen in no photograph. */
export const BACK_EAVE = 3.9, BACK_RISE = 1.5;
/** The tower (22, 27): its walls stand up out of the roofs to a cornice about 0.4 m over the gabled block's apex;
 * its pyramid roof about 0.8 m high and the finial on it about 0.8 m more. 27: the finial's top about level with
 * the gabled block's apex seen 4 m nearer; its cornice about 55 px under it there, at about 40 px a metre. */
export const TOWER_TOP = A_APEX + 0.4, TOWER_RISE = 0.8;
/** The walls' render: a pale butter yellow in every photograph. The kit's nearest (see the report). */
export const RENDER = "renderButter";
/** The glazed tiles of every roof: a deep cobalt blue in every photograph; the kit's nearest is a grey blue. */
export const TILES = "roofBlue";
/** Wall thickness and the windows' depth in it. */
export const SKIN = 0.35, REVEAL = 0.16;

// ---- the walls -------------------------------------------------------------------------------------------------
// Each face is a straight wall from p to q (anticlockwise on the map, so outward is to the right of the way it
// goes), from y0 to y1, with its openings: s (the middle, along the wall from p), w, y0, y1, kind ("window",
// "arched", "door", "french", "open", "openArched", "vent"). `gable`: the apex of a triangle on its top;
// `rake`: its top's height at q when it slopes from y1 at p.
/** A wall's frame (../kit/plan.js, frameOf) with its start p. */
export const faceOf = (p, q) => ({ p, ...frameOf(p, q) });
const sq = (s, w, [y0, y1]) => ({ s, w, y0, y1, kind: "window" });
const arched = (s, w, [y0, y1], kind = "arched") => ({ s, w, y0, y1, kind });
const wall = (name, p, q, y0, y1, open = [], more = {}) => ({ name, p, q, y0, y1, open, ...frameOf(p, q), ...more });

/** The main block's front, its upper windows' places (29: at 0.22, 0.45, 0.64 and 0.83 of the front). */
const MS = [1.6, 3.1, 4.5, 5.85];
/** The low wing's French windows, 1.0 m apart from 1.3 m along it (29: the plaques fill the first metre). */
const FR = [0, 1, 2, 3, 4].map((k) => 1.05 + k * 0.95);

export const FACES = [
  // the main block's front (29, 1, 157): four round-headed windows upstairs; three square ones and the door below
  wall("mainS", [ARC_E, 0], [MAIN_E, 0], FOOT, EAVE, [
    ...MS.map((s) => arched(s, 1.0, UP)),
    ...MS.slice(0, 3).map((s) => sq(s, 1.0, GROUND)),
    arched(MS[3], DOOR.w, [DOOR.y0, DOOR.y1], "door"),
  ], { gable: MAIN_APEX }),
  // its west wall over the arcade (22): two square windows upstairs; in the arcade a door
  wall("mainW", [ARC_E, ARC_N], [ARC_E, 0], FOOT, EAVE, [sq(1.25, 0.9, UP_SQ), sq(3.45, 0.9, UP_SQ),
    { s: 2.35, w: 1.1, y0: ARC_FLOOR + 0.02, y1: 2.7, kind: "door" }]),
  // its east wall over the wing's terrace, between the front and the room on the wing (no window seen)
  wall("mainE", [MAIN_E, 0], [MAIN_E, U.front], TERRACE - 0.25, EAVE),
  // the north wall of the main and the gabled blocks (no photograph): windows by the front's rule; the low back
  // block covers the ground floor of its east part
  wall("mainN", [MAIN_E, -DEPTH], [0, -DEPTH], FOOT, EAVE, [
    ...[1.6, 3.3, 5.0, 8.2].map((s) => sq(s, 0.9, UP_SQ)),
    ...[4.4, 6.0, 8.2].map((s) => sq(s, 0.9, GROUND)),
  ], { gablePts: [[0, EAVE], [MAIN_E - A_END, EAVE], [MAIN_E - A_END, EAVE + (A_END - ARC_E) * Math.tan(MAIN_PITCH)], [(MAIN_E - ARC_E) / 2, MAIN_APEX]] }),
  // the tall gabled block's west end (22, 27): blank but for a narrow window high in the gable
  wall("gableW", [0, -DEPTH], [0, ARC_N], FOOT, EAVE, [{ s: (DEPTH + ARC_N) / 2, w: 0.36, y0: EAVE + 0.15, y1: EAVE + 1.2, kind: "slit" }], { gable: A_APEX }),
  // its south wall over the arcade (22, 23, 29): a square window upstairs; in the arcade a door
  wall("gableS", [0, ARC_N], [ARC_E, ARC_N], FOOT, EAVE, [sq(1.25, 0.9, UP_SQ),
    { s: 1.25, w: 1.0, y0: ARC_FLOOR + 0.02, y1: 2.7, kind: "door" }]),
  // the arcade's west front (22, 23, 27): three round arches
  wall("arcW", [0, ARC_N], [0, 0], FOOT, ARC_TOP, [0.85, 2.3, 3.75].map((s) => arched(s, 1.0, [ARC_FLOOR + 0.02, 2.88], "openArched"))),
  // its south end, in the front (28, 23): one big arch; its top follows the lean-to
  wall("arcS", [0, 0], [ARC_E, 0], FOOT, ARC_TOP, [arched(1.25, 1.45, [ARC_FLOOR + 0.02, 3.05], "openArched")], { rake: ARC_ROOF_HIGH - 0.02 }),
  // the low wing's front (29, 157, 1): five French windows, the row of lattices over them
  wall("wingS", [MAIN_E, 0], [LEN, 0], FOOT, WING_TOP, [
    ...FR.map((s) => arched(s, 0.85, FRENCH, "french")),
    ...[[0.7, 1.1], [2.3, 1.0], [3.35, 0.26], [4.4, 1.0]].map(([s, w]) => ({ s, w, y0: VENT[0], y1: VENT[1], kind: "vent" })),
  ]),
  // its east side (no photograph): French windows by the front's rule
  wall("wingE", [LEN, 0], [LEN, -DEPTH], FOOT, WING_TOP, [1.5, 3.5, 6.0, 8.0].map((s) => arched(s, 0.85, FRENCH, "french"))),
  // its parapet over the back block, east of the room on it
  wall("wingN", [LEN, -DEPTH], [U.u1, -DEPTH], BACK_EAVE - 0.2, WING_TOP),
  // the room on the wing (29, 1): its front, its round corner (below), its east and north walls
  wall("roomS", [U.u0, U.front], [U.u1 - U.r, U.front], TERRACE - 0.25, U_TOP, [sq(0.75, 1.05, UP_SQ)]),
  wall("roomE", [U.u1, U.front - U.r], [U.u1, -DEPTH], TERRACE - 0.25, U_TOP, [1.2, 3.3, 5.4].map((s) => sq(s, 0.9, UP_SQ))),
  wall("roomN", [U.u1, -DEPTH], [U.u0, -DEPTH], BACK_EAVE - 0.2, U_TOP),
  // the tower's walls over the roofs (22, 27): a small window in each face, the west one at its south end (22)
  ...[[[TOWER.u0, TOWER.w0], [TOWER.u0, TOWER.w1], 1.95], [[TOWER.u0, TOWER.w1], [TOWER.u1, TOWER.w1], 1.3],
    [[TOWER.u1, TOWER.w1], [TOWER.u1, TOWER.w0], 1.3], [[TOWER.u1, TOWER.w0], [TOWER.u0, TOWER.w0], 1.3]]
    .map(([p, q, s], k) => wall(`tower${k}`, p, q, EAVE - 0.2, TOWER_TOP - 0.05, [{ s, w: 0.5, y0: TOWER_TOP - 1.0, y1: TOWER_TOP - 0.4, kind: "slit" }])),
  // the low block at the back (no photograph): square windows by the ground floor's rule
  wall("backW", [NOTCH, -DEPTH_E], [NOTCH, -DEPTH], FOOT, BACK_EAVE, [sq(2.2, 0.9, [1.4, 3.0])]),
  wall("backN", [LEN, -DEPTH_E], [NOTCH, -DEPTH_E], FOOT, BACK_EAVE, [1.6, 3.6, 5.6, 7.6].map((s) => sq(s, 0.9, [1.4, 3.0]))),
  wall("backE", [LEN, -DEPTH], [LEN, -DEPTH_E], FOOT, BACK_EAVE, [sq(2.2, 0.9, [1.4, 3.0])]),
];

/** The room's round corner, as short straight walls round a quarter circle from its front to its east side. */
export const ROUND = (() => {
  const c = [U.u1 - U.r, U.front - U.r], n = 6, out = [];
  for (let k = 0; k < n; k++) {
    const a0 = (Math.PI / 2) * (k / n), a1 = (Math.PI / 2) * ((k + 1) / n);
    const p = [c[0] + U.r * Math.sin(a0), c[1] + U.r * Math.cos(a0)], q = [c[0] + U.r * Math.sin(a1), c[1] + U.r * Math.cos(a1)];
    const f = frameOf(p, q);
    // the windows wrap round the corner (1, 29): the middle four pieces are glazed
    const open = k > 0 && k < n - 1 ? [{ s: f.l / 2, w: f.l + 0.002, y0: UP_SQ[0], y1: UP_SQ[1], kind: "band" }] : [];
    out.push(wall(`round${k}`, p, q, TERRACE - 0.25, U_TOP, open));
  }
  return out;
})();

// ---- helpers ------------------------------------------------------------------------------------------------
/** The spring of a round-headed opening: its crown less half its width. */
export const springOf = (o) => o.y1 - o.w / 2;
/** Whether an opening's head is round. */
export const isArched = (o) => ["arched", "door", "french", "openArched"].includes(o.kind);

/** The outline of an opening (points s, y along its wall), grown by g on every side: square, or round-headed. */
export function openingShape(o, g = 0, n = 14) {
  const s0 = o.s - o.w / 2 - g, s1 = o.s + o.w / 2 + g, y0 = o.y0 - g;
  if (!isArched(o)) return [[s0, y0], [s1, y0], [s1, o.y1 + g], [s0, o.y1 + g]];
  const r = o.w / 2 + g, sp = springOf(o), pts = [[s0, y0], [s1, y0]];
  for (let k = 0; k <= n; k++) { const a = (Math.PI * k) / n; pts.push([o.s + r * Math.cos(a), sp + r * Math.sin(a)]); }
  return pts;
}

/** A flat shape of points (s, y) on a wall (frame { p, t, n }), raised from d0 to d1 out of it. `holes`: lists of
 * points cut out of it. */
export function plateOn(b, m, f, pts, d0, d1, holes = []) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
  const g = new THREE.ExtrudeGeometry(s, { depth: d1 - d0, bevelEnabled: false, curveSegments: 12 });
  g.applyMatrix4(new THREE.Matrix4().makeBasis(
    new THREE.Vector3(f.t[0], 0, f.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.n[0], 0, f.n[1]),
  ).setPosition(f.p[0] + f.n[0] * d0, 0, f.p[1] + f.n[1] * d0));
  b.add(g, m);
}

/** A slab whose top edge runs from (c0, y0) to (c1, y1) across a ridge that runs along `axis` ("u" or "w"), t
 * thick under that line, from l0 to l1 along the axis: a roof's slope, a tile's roll. */
export function slope(b, m, axis, [c0, y0], [c1, y1], l0, l1, t) {
  const len = Math.hypot(c1 - c0, y1 - y0);
  if (axis === "w") {
    const g = new THREE.BoxGeometry(len, t, Math.abs(l1 - l0));
    g.translate(len / 2, -t / 2, (l0 + l1) / 2);
    // the slab's length runs along u, its width along w
    g.rotateZ(Math.atan2(y1 - y0, c1 - c0));
    g.translate(c0, y0, 0);
    b.add(g, m);
    return;
  }
  {
    // across the ridge is w: build it with u for w, then turn it a quarter about y (u -> -w, w -> u)
    const gg = new THREE.BoxGeometry(len, t, Math.abs(l1 - l0));
    gg.translate(len / 2, -t / 2, 0);
    gg.rotateZ(Math.atan2(y1 - y0, -(c1 - c0)));
    gg.translate(-c0, y0, 0);
    gg.rotateY(Math.PI / 2);
    gg.translate((l0 + l1) / 2, 0, 0);
    b.add(gg, m);
  }
}

/** A round solid standing from y0 to y1 at (u, w). */
export function cylinder(b, m, u, w, r0, r1, y0, y1, n = 16) {
  const g = new THREE.CylinderGeometry(r1, r0, y1 - y0, n);
  g.translate(u, (y0 + y1) / 2, w);
  b.add(g, m);
}
