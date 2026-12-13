// The University History Museum (校史博物馆), Gulou campus: the old library of the University of Nanking
// (金陵大学图书馆), designed by Yang Tingbao, finished 1936-37. Its outline, its frame and its sizes.
// Frame: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nothing here is measured on site. Each size says what it was read from:
//   063   Commons photograph 63 (Jinling Daxuetang, P1040735): from the north-west, over the 金陵大学堂 stone,
//         the middle block's top two levels (a lower eave over the first floor, the upper floor under its own
//         歇山 roof: a 重檐 roof) and, to the right, the west wing's roof, lower than the middle block's.
//   066   Commons photograph 66 (P1040739, the same walk): the west wing's north face, close and from below:
//         a stone plinth, a ground floor of grey brick with tall windows, a thick pale band, an upper floor
//         of grey brick with red columns and wide red-framed windows, a painted beam, the eave, the 歇山 roof.
//   web   the university's pages (zcc.nju.edu.cn, historymuseum.nju.edu.cn) and zh.wikipedia 金陵大学旧址:
//         reinforced concrete, grey brick walls, roofs of grey round tiles; "three storeys in the middle, two at
//         the sides"; the middle block's roof 重檐歇山, the wings' 单檐歇山; the plan a cross; the main entrance
//         in the middle of the north front with a marble door surround, on the campus axis facing 北大楼;
//         "the ground floor a solid wall with upright windows, the upper floor large windows".
import { frameOf, wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778616), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16700.9, -6984.4];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf).
 * A0 north-west, A1 south-west, A2 south-east, A3 north-east. */
export const RINGS = {
  // A: 校史博物馆 (WAY-88778616); the map's block is 10 m high (estimated, not measured)
  "WAY-88778616": { outer: [[-27.5, -6.9], [-24.7, 13.9], [27.4, 6.9], [24.6, -14.0]], holes: [], mapHeight: 10 },
};
const RING = RINGS["WAY-88778616"].outer;

// The building's own frame. The north front runs from the north-west corner (A0) to the north-east one (A3).
// s: metres along the north front from its west end. d: metres into the building from the north front (south).
const NW = RING[0];
const F = frameOf(RING[0], RING[3]);
export const T = F.t;                          // along the north front, to the east (and a little north)
export const S = [-T[1], T[0]];                // into the building, to the south (t, y, S are right-handed)
export const LENGTH = F.l;                     // 52.58 m
/** The outline is a rectangle to within 5 cm: A1 lies 20.99 m behind the north front. */
export const DEPTH = (RING[1][0] - NW[0]) * S[0] + (RING[1][1] - NW[1]) * S[1];
/** The map point [x, z] at s along the north front and d into the building. */
export const plan = (s, d) => [NW[0] + s * T[0] + d * S[0], NW[1] + s * T[1] + d * S[1]];
/** The point [x, y, z] at s, d and height y. */
export const at = (s, d, y) => { const p = plan(s, d); return [p[0], y, p[1]]; };
/** A box in the building's frame: s0..s1 along the front, d0..d1 into the building, y0..y1. */
export const sbox = (bx, m, s0, s1, d0, d1, y0, y1) => bx.add(m, NW, { t: T, n: S }, s0, s1, d0, d1, y0, y1);

// ---- the plan: a cross inside the outline ------------------------------------------------------------------
// The web says the plan is a cross; 063 shows the middle block standing forward of the west wing (its lower
// eave turns the corner in front of the wing's roof). OpenStreetMap has one rectangle for it all, so the cross
// is drawn inside the rectangle: the middle block takes the whole depth, the wings stand back from both long
// sides. How far they stand back, and how wide the middle block is, are estimated.
/** The middle block's width along the front (estimated: 063 shows about five bays on its upper floor). */
export const MID_W = 22.0;
export const C0 = (LENGTH - MID_W) / 2, C1 = (LENGTH + MID_W) / 2;
/** How far each wing stands back from the north and the south sides (estimated, after 063). */
export const BACK = 3.0;
export const W0 = BACK, W1 = DEPTH - BACK;
/** The cross, anticlockwise on the map, in [s, d]. */
export const CROSS_SD = [
  [0, W0], [0, W1], [C0, W1], [C0, DEPTH], [C1, DEPTH], [C1, W1], [LENGTH, W1],
  [LENGTH, W0], [C1, W0], [C1, 0], [C0, 0], [C0, W0],
];
export const CROSS = CROSS_SD.map(([s, d]) => plan(s, d));
/** The middle block's rectangle, anticlockwise on the map. */
export const MID_SD = [[C0, 0], [C0, DEPTH], [C1, DEPTH], [C1, 0]];
export const MID_RECT = MID_SD.map(([s, d]) => plan(s, d));
/** The walls of the cross and of the middle block, each with its ends in [s, d]. */
export const CROSS_WALLS = wallsOf(CROSS).map((w, k) => ({ ...w, a: CROSS_SD[k], b: CROSS_SD[(k + 1) % CROSS_SD.length] }));
export const MID_WALLS = wallsOf(MID_RECT).map((w, k) => ({ ...w, a: MID_SD[k], b: MID_SD[(k + 1) % 4] }));

// ---- heights above the ground at the door; all estimated ---------------------------------------------------
// No photo sphere shows the building (the three within 250 m are trees and sky). The heights are a storey count
// (web: two storeys at the sides, three in the middle; 066 and 063 show them) with storey heights of the
// building's kind, proportioned by scale on 066 from the ground windows' width (taken as 1.0 m).
/** The walls go down to here. pack.py ground at the door: the ground under the outline is 2.7 m below the
 * door's at its lowest (the south corners) and nowhere above it: FOOT at most -3.5. */
export const FOOT = -3.6;
/** The stone plinth's top, the ground floor's level (066: the plinth stands about 1.0 to 1.3 m). */
export const PLINTH = 1.0;
/** The ground floor's windows: [sill, head] (066: tall, upright, about twice as tall as wide, just over the
 * plinth). */
export const ROW1 = [1.4, 3.4];
export const WIN1 = 1.0, PAIR_GAP = 0.5;       // a ground window's width; the pier between a pair (066)
/** The pale band between the floors: a flat face, then a cornice standing further out (066). */
export const BAND = [3.95, 4.55], CORNICE = [4.55, 4.95];
/** The upper floor's windows: [sill, head] (066: wide groups of three lights filling a bay between two red
 * columns, a low brick sill wall under them, the painted beam just over them). */
export const ROW2 = [5.55, 8.15];
/** The painted beam at the top of the walls (066: blue-green paint, about 0.6 m tall). */
export const BEAM = [8.3, 8.95];
/** The brick ends here; the brackets stand between the beam and the eave. */
export const WALL_TOP = 9.2;
/** The eave's edge, where the tiles end (066: just over the beam). A storey about 4 m; two over a 1 m plinth. */
export const EAVE = 9.45;
/** The middle block's upper floor (063): its lower eave runs round its foot, red columns and wide red windows
 * under its own painted beam and the top eave. */
export const SKIRT_TOP = 10.5;                 // where the lower eave's tiles meet the wall
export const ROW3 = [10.95, 12.75];
export const BEAM3 = [12.85, 13.45];
export const WALL3_TOP = 13.7;
export const EAVE3 = 13.95;

// ---- the walls' rhythm (066) ---------------------------------------------------------------------------------
export const REVEAL = 0.25;                    // how far the glass stands behind the wall's face (assumed)
export const SKIN = 0.32;                      // the brick drawn before the glass
export const COL = 0.38;                       // a red column's width (066: about a third of a ground window)
export const COL_OUT = 0.14;                   // how far it stands out of the brick
export const SIDE = 0.35;                      // the brick between a column and the window group beside it
/** The wings' long faces: from the free end, a plain brick bay (066: no column, no upper window; one ground
 * window), then three bays between red columns to the middle block. */
export const END_BAY = 3.3;
/** The middle block's long faces: a brick pier at each end, then five bays (063: about five on its top floor). */
export const MID_PIER = 1.5, MID_BAYS = 5;

// ---- the roofs (063, 066; web: dark grey round tiles) -----------------------------------------------------
export const OVER = 1.3;                       // the eaves stand this far out (066: deep eaves)
/** The slopes hollow a little: [part of the run, part of the rise], eave to ridge (as 西大楼's). The third
 * level is where a 歇山 end turns from a hip to an upright gable. */
export const PROFILE = [[0, 0], [0.25, 0.17], [0.41, 0.31], [0.663, 0.567], [1, 1]];
export const GABLE_LEVEL = 2;
export const RIB = 0.38;                       // the round tiles' rows are this far apart (as 西大楼's)
export const RIDGE_BAND = 0.5;                 // a ridge is a dark upright band this high on the tiles
export const ORNAMENT = 1.5;                   // a ridge's end ornament stands this far above it (065, 067)
/** The wings' ridge (063: lower than the middle block's top eave; it is drawn just under it). */
export const WING_RIDGE = 13.5;
/** The middle block's ridge (063: its roof is about as tall as its top floor and a third). */
export const MID_RIDGE = 19.4;

// ---- the entrance (web: a marble door surround in the middle of the north front) ---------------------------
// Its form is not seen in any reference: a door, a pale stone surround, and steps up to the floor's level.
export const DOOR = { half: 1.15, top: 3.5, frame: 0.45, out: 0.15 };
export const STEPS = { half: 3.5, n: 6, tread: 0.35, landing: 1.2 };
