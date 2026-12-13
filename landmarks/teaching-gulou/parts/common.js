// Teaching Building (教学楼), Gulou campus: its outline, its frame and its sizes.
// Frame of the map: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nanjing has no LiDAR that anyone can open: the plan is OpenStreetMap's outline, and every height here is
// estimated. The one reference that shows the building is a Wikimedia Commons photograph, numbered in the pack:
//   191  (董辰兴, CC BY-SA 4.0) "南京大学鼓楼校区教学楼北侧": the north front from the north, standing before
//        the bay's east pier, close and low, looking up and a little west: one column of windows of the east
//        part (left), the entrance bay (brick piers each side of a pale middle with the doors, a canopy, two
//        rows of windows and three round-headed ones), the west part running off to the right behind plane
//        trees. Its right-hand part looks lower only because it is farther: the parapet's line and the rows'
//        heights on both sides fall on one plane of one height.
// No Street View panorama shows it (91: trees; 50, 1: trees, silhouettes, 大礼堂 in the way).
// Which front: the long main block's north side, A9 to A10. Of the outline's north sides only that one is long
// and straight on both sides of a middle; the west wing's north side lies 7 m back from it and the east wing's
// 8 m back, and 191 shows no step either side of the entrance bay. The plan is symmetrical about the main
// block's middle (the wings 31.3 and 29.7 m long, set back 7.0 and 8.1 m), so the entrance bay is drawn there.
// The hall 大礼堂 stands 8 m north of the main block's east third, behind the camera's left: it is outside the
// photograph, which agrees.
import * as THREE from "three";
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778622), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16806, -6861.2];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf).
 * A0, A1 the west wing's west end; A1 to A3 its south side and east end; A3 to A4 the main block's south side;
 * A4 to A7 the east wing; A8, A9 the main block's east end; A9 to A10 its north side (191); A10, A11 its west
 * end; A11 to A0 the west wing's north side. */
export const RINGS = {
  // A: 教学楼 (WAY-88778622); the map's block is 14.4 m high (osm-levels, not measured)
  "WAY-88778622": { outer: [[-64.5, 5.5], [-62.5, 19.5], [-31.5, 15.1], [-32.3, 9.2], [35.9, -0.4], [36.9, 6.5], [66.3, 2.3], [64.3, -11.6], [36.7, -7.7], [35.6, -15.7], [-39.0, -5.2], [-38.0, 1.8]], holes: [], mapHeight: 14.4 },
};
const RING = RINGS["WAY-88778622"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
// The outline is square to within 0.1 m, turned 8.0 degrees from the map's axes. The parts are drawn in a frame
// square to it: u along the main block's north side from its west corner (A10) toward A9 (east), w to the south
// (w < 0 is in front of the north side), y up. LOCAL turns that frame into the map's (model.js sets it).
const F = frameOf(RING[10], RING[9]);
export const LOCAL = new THREE.Matrix4()
  .makeBasis(new THREE.Vector3(F.t[0], 0, F.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(F.n[0], 0, F.n[1]))
  .setPosition(RING[10][0], 0, RING[10][1]);
/** The map point [x, z] of the frame's point (u, w). */
export const toMap = (u, w) => [RING[10][0] + u * F.t[0] + w * F.n[0], RING[10][1] + u * F.t[1] + w * F.n[1]];

// ---- the plan in that frame (the outline's points, squared to 0.05 m) ---------------------------------------
/** The main block: 75.32 m along its north side, 15.19 m deep. */
export const MAIN_L = 75.32, MAIN_D = 15.19;
/** The west wing: from u -26.73 to 4.6, w 7.05 to 21.17. The east wing: u 73.5 to 103.2, w 8.07 to 22.13. */
export const PLAN = [
  [-26.73, 7.05], [-26.73, 21.17], [4.6, 21.17], [4.6, MAIN_D], [73.5, MAIN_D], [73.5, 22.13],
  [103.2, 22.13], [103.2, 8.07], [MAIN_L, 8.07], [MAIN_L, 0], [0, 0], [0, 7.05],
];

// ---- heights above the ground at the door (y = 0); all estimated -------------------------------------------
/** The walls go down to here. pack.py ground at the door: the map's ground under the outline's points is 0.6 m
 * below to 0.8 m above the door's; FOOT at most -1.5. */
export const FOOT = -1.5;
// Scale (191). The photograph looks up at the entrance bay from close by; its east pier is the nearest upright
// edge, where a storey (3.9 m, a usual teaching storey) is about 185 px of the 1600 px copy, 48 px a metre. The
// heights are read in storeys there and along the walls, where the photograph's horizon (about 910 px) gives
// the share of each nearer or farther part.
/** A storey (estimated: a usual teaching block's; 191 gives the rows' spacing, not metres). */
export const STOREY = 3.9;
/** The wings' ground floor, at the top of the pale base (191: the base's top 115 px over the doors' sill,
 * about 0.6 of a storey). The doors stand at the ground under the canopy; inside, a half flight goes up. */
export const FLOOR = 2.4;
/** The pale grey base under the brick, its pale band on top (191). */
export const PLINTH = FLOOR - 0.3;
/** The window rows of the main block and wings, [sill, head] (191: three rows over the base, each 2.25 m tall,
 * the sill about 1.0 m over its floor). */
export const ROWS = [0, 1, 2].map((k) => [FLOOR + k * STOREY + 1.0, FLOOR + k * STOREY + 3.25]);
/** The pale band over the top row (191, the west part). */
export const BAND = [FLOOR + 11.3, FLOOR + 11.55];
/** The flat roof's top, under the parapet (estimated: a slab over the third storey). */
export const ROOF = FLOOR + 12.0;
/** The parapet's top with its pale coping (191: about 2.1 m over the top row's heads, both sides of the bay). */
export const TOP = FLOOR + 12.8;
/** The basement's low windows in the base (191: under each column of windows). */
export const BASEWIN = [0.8, 1.4];

// ---- the plan's rules --------------------------------------------------------------------------------------
/** Wall thickness. */
export const SKIN = 0.36;
/** The columns of windows: each a strip 2.4 m wide of three windows with pale panels between (191); the
 * columns 3.8 m apart (191: about 3.4 to 3.9 m by the east part's foreshortened rhythm). */
export const WIN_W = 2.4, PITCH = 3.8, BASE_W = 1.6;

// ---- the entrance bay (191), in the middle of the north side ------------------------------------------------
/** Its middle along u, and its width: two brick piers 3.8 m wide each side of the pale middle 8.3 m wide
 * (191: the pale middle about 8.3 m and the piers 3.6 and 4.1 m at the scale of each). */
export const BAY_C = MAIN_L / 2, PIER_W = 3.8, MID_W = 8.3, BAY_W = 2 * PIER_W + MID_W;
export const B0 = BAY_C - BAY_W / 2, B1 = BAY_C + BAY_W / 2;
/** The piers' fronts stand 0.6 m before the north side; the pale middle 0.5 m behind them. The bay reaches 6 m
 * back into the building (estimated: the stair behind it). */
export const PIER_OUT = -0.6, MID_OUT = -0.1, BAY_BACK = 6;
/** The piers' tops with their pale copings (191: 4.3 storeys over the doors' sill at both piers, 17.2 m; 2 m
 * over the main block's parapet). */
export const PIER_TOP = 17.2;
/** The raised brick block over the middle, set back behind the piers and 1.2 m in from the bay's ends; it holds
 * the three round heads (191: its coping 2.4 m over the piers' at their scale, being farther a little more). */
export const ATTIC_IN = 1.2, ATTIC_TOP = 19.6;
/** The stair's windows in the piers, [sill, head], half a storey off the floors (191), 1.1 m wide; the pale
 * bands over them. */
export const STAIR = [[4.7, 7.0], [8.9, 11.05], [12.8, 14.7]], STAIR_W = 1.1;
export const STAIR_BAND = [7.25, 11.25, 15.0];
/** The pale middle (191): three doors under the canopy, then two rows of windows and the round-headed ones, in
 * three columns 2.7 m apart, the windows 1.7 m wide. */
export const MID_S = [-2.7, 0, 2.7], MID_WIN = 1.7;
export const DOOR = [0, 3.7], DOOR_W = 1.7;
export const MID_ROWS = [[6.8, 9.2], [10.9, 13.1]];
/** The round-headed windows: sill, the springing of the head, its radius; and the pale ring round each head
 * (191: their rings' tops a little under the piers' tops). */
export const ARCH_SILL = 14.6, SPRING = 15.75, ARCH_R = MID_WIN / 2, RING_R = 1.2;
/** The canopy over the doors (191: 10.3 m wide, its thick edge from 4.2 to 5.1 m, about 1.8 m before the
 * piers). */
export const CANOPY_W = 10.3, CANOPY = [4.2, 5.1], CANOPY_OUT = -2.4;

// ---- the walls ---------------------------------------------------------------------------------------------
/** Columns of windows centred on a run from a to b, PITCH apart, at least 1 m from its ends. */
export function columns(a, b) {
  const n = Math.max(0, Math.floor((b - a - 2 - WIN_W) / PITCH) + 1);
  const mid = (a + b) / 2;
  return Array.from({ length: n }, (_, k) => mid + (k - (n - 1) / 2) * PITCH);
}

const wall = (name, k, cols, gaps = []) => {
  const p = PLAN[k], q = PLAN[(k + 1) % PLAN.length];
  return { name, p, q, cols, gaps, ...frameOf(p, q) };
};
const len = (k) => frameOf(PLAN[k], PLAN[(k + 1) % PLAN.length]).l;

// The north side (191): s runs from A9 (east) to A10 (west), so the bay is s B0 to B1 (it is symmetrical). The
// columns on each side of it start 1.2 m from its piers (191: the east part's nearest window 1.1 m from the
// pier), seven a side. Every other side has its columns centred by the same rule (no photograph shows them).
const NEAR = (k) => B0 - 1.2 - WIN_W / 2 - k * PITCH;
const northCols = [];
for (let k = 0; k < 7; k++) northCols.push(NEAR(k), MAIN_L - NEAR(k));

export const WALLS = [
  wall("wwingW", 0, columns(0, len(0))),
  wall("wwingS", 1, columns(0, len(1))),
  wall("wwingE", 2, columns(0, len(2))),
  wall("mainS", 3, columns(0, len(3))),
  wall("ewingW", 4, columns(0, len(4))),
  wall("ewingS", 5, columns(0, len(5))),
  wall("ewingE", 6, columns(0, len(6))),
  wall("ewingN", 7, columns(0, len(7))),
  wall("mainE", 8, columns(0, len(8))),
  wall("mainN", 9, northCols.sort((x, y) => x - y), [[B0, B1]]),
  wall("mainW", 10, columns(0, len(10))),
  wall("wwingN", 11, columns(0, len(11))),
];
// Each end of each wall: an outer corner (the walls turn outward round it) or an inner one.
for (let k = 0; k < WALLS.length; k++) {
  const a = WALLS[k], prev = WALLS[(k + WALLS.length - 1) % WALLS.length], next = WALLS[(k + 1) % WALLS.length];
  const outer = (f, g) => f.t[0] * g.t[1] - f.t[1] * g.t[0] < 0;
  a.outer = [outer(prev, a), outer(a, next)];
}

/** How far a band along a wall reaches past each end: e at an outer corner, -inner at an inner one. */
export const reach = (f, e, inner = 0) => [f.outer[0] ? -e : inner, f.outer[1] ? f.l + e : f.l - inner];

/** The runs of a wall between its gaps (the entrance bay): [[a, b]]. */
export function runs(f) {
  const out = [];
  let a = 0;
  for (const [g0, g1] of [...f.gaps].sort((p, q) => p[0] - q[0])) { out.push([a, g0]); a = g1; }
  out.push([a, f.l]);
  return out;
}

/** A wall's run cut into bands at the openings' sills and heads; in each band, the piers between the openings
 * that cross it: [{ a, b, y0, y1 }]. openings: [{ s0, s1, y0, y1 }]. */
export function pieces(a0, b0, openings, y0, y1) {
  const levels = [...new Set([y0, y1, ...openings.flatMap((o) => [o.y0, o.y1])])].filter((y) => y >= y0 && y <= y1).sort((p, q) => p - q);
  const out = [];
  for (let k = 0; k + 1 < levels.length; k++) {
    const [ya, yb] = [levels[k], levels[k + 1]], m = (ya + yb) / 2;
    let a = a0;
    for (const o of openings.filter((o) => o.y0 < m && o.y1 > m && o.s1 > a0 && o.s0 < b0).sort((p, q) => p.s0 - q.s0)) {
      if (o.s0 > a) out.push({ a, b: o.s0, y0: ya, y1: yb });
      a = Math.max(a, o.s1);
    }
    if (b0 > a) out.push({ a, b: b0, y0: ya, y1: yb });
  }
  return out;
}
