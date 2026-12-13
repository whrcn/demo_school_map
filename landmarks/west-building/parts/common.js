// The West Building (西大楼, 裴义理楼), Gulou campus: its outline, its frame and its sizes.
// Frame: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nothing here is measured on site. Each size says what it was read from:
//   p91   panorama 91 (2018-02), the east front from the lawn, about 42 m off. Its place and heading were fitted
//         to six bearings (the north-east corner, the porch, the two lower ridges' ornaments, the high roof's
//         two ornaments): about (52, -7), 17 m from the recorded place, heading 2.8 degrees off, rms 0.3
//         degrees. Its pitch is about 3.7 degrees off: the porch's foot reads +1.5 degrees, not -2.2. Every
//         height from it is corrected for that.
//   252   Commons photograph 252 (西大楼 - panoramio): a corner of the building in snow, close; the wall's stone,
//         the eave's blocks, the 歇山 end with its red gable.
//   254   Commons photograph 254 (西大楼 - panoramio - zhanyoun): the east front from the lawn, in snow.
//   wp    zh.wikipedia, 金陵大学旧址: built 1925, two storeys over a basement, 歇山 roof of round tiles, grey
//         brick, the plinth and the window lintels in blue-grey stone.
import { frameOf, wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778613). */
export const CENTRE = [-16780.4, -6776.4];

/** OpenStreetMap's outline (© OpenStreetMap contributors, ODbL) in the model's frame, anticlockwise on the map:
 * A0 north-west, A1 south-west, A2 south-east, A3 north-east. */
export const RINGS = {
  // A: 西大楼（数学系） (WAY-88778613); the map's block is 10 m high (estimated, not measured)
  "WAY-88778613": { outer: [[-13.4, -23.4], [-6.9, 26.0], [13.4, 23.3], [6.9, -26.0]], holes: [], mapHeight: 10 },
};
const RING = RINGS["WAY-88778613"].outer;

// The building's own frame. The east front runs from the north-east corner (A3) to the south-east one (A2).
// s: metres along the east front from its north end. d: metres into the building from the east front (west).
const NE = RING[3];
const F = frameOf(RING[3], RING[2]);
export const T = F.t;                          // along the east front, to the south
export const W = [-T[1], T[0]];                // into the building, to the west (t, y, W are right-handed)
export const LENGTH = F.l;                     // 49.73 m
/** The outline is a rectangle to within 8 cm: A0 lies 20.47 m behind the east front. */
export const DEPTH = (RING[0][0] - NE[0]) * W[0] + (RING[0][1] - NE[1]) * W[1];
/** The map point [x, z] at s along the east front and d into the building. */
export const plan = (s, d) => [NE[0] + s * T[0] + d * W[0], NE[1] + s * T[1] + d * W[1]];
/** The point [x, y, z] at s, d and height y. */
export const at = (s, d, y) => { const p = plan(s, d); return [p[0], y, p[1]]; };
/** The building's rectangle, anticlockwise on the map: north-west, south-west, south-east, north-east. */
export const RECT = [plan(0, DEPTH), plan(LENGTH, DEPTH), plan(LENGTH, 0), plan(0, 0)];
/** Its four walls: 0 the back (west), 1 the south end, 2 the east front (it runs north), 3 the north end. */
export const WALLS = wallsOf(RECT);
/** A box in the building's frame: s0..s1 along the front, d0..d1 into the building, y0..y1. */
export const sbox = (bx, m, s0, s1, d0, d1, y0, y1) => bx.add(m, NE, { t: T, n: W }, s0, s1, d0, d1, y0, y1);

// The door: in the middle of the east front (254, p91: the porch is on the middle within a metre or two).
export const AXIS = LENGTH / 2;                // s of the door's axis

// ---- heights above the ground at the door; all estimated ---------------------------------------------------
/** The walls go down to here. pack.py ground: the ground under the outline is 0.5 m below the door's at its
 * lowest, 0.6 m above at its highest. */
export const FOOT = -1.5;
/** Two storeys over a basement (wp; p91 shows two rows of windows over a stone plinth). Each row: [sill, head].
 * p91, by scale from the eave above the porch's foot: the ground windows 2.05 to 4.55 m, the upper ones 5.85 to
 * 8.25 m. A storey is about 3.6 m; the ground floor stands about 1.2 m up, over the basement. */
export const ROWS = [[2.05, 4.55], [5.85, 8.25]];
/** The stone plinth's top (252: a pale base under the ground windows' sill band; its height is assumed). */
export const PLINTH = 0.9;
/** The brick ends here, under the band of blocks at the eave (252, p91). */
export const WALL_TOP = 9.05;
/** The eave's edge, where the tiles end. p91: 1.6 + 41.2 x tan 10.4 deg = 9.2 m. */
export const EAVE = 9.2;
/** The top of the two lower ridges. p91, at four places along them: 17.4 to 17.6 m. */
export const RIDGE = 17.5;
/** The top of the high middle roof's ridge. p91: 1.6 + 52.5 x tan 19.3 deg = 20.0 m. */
export const HIGH_RIDGE = 20.0;
export const RIDGE_BAND = 0.55;                // a ridge is a dark upright band this high on the tiles (as 东大楼's)
export const ORNAMENT = 1.5;                   // a ridge's end ornament stands this far above it (p91: about 1.5 m)

// ---- the walls' rhythm (p91, 252): windows 1.0 m wide in pairs and threes, wide piers between the groups ----
export const WIN = 1.0;                        // a window's width (p91: about 0.95 to 1.0 m)
export const NARROW = 0.45;                    // the pier inside a group
export const PIER = 1.1;                       // the pier between two groups (p91: 1.0 to 1.2 m)
export const CORNER = 2.45;                    // the pier at a corner (p91: about 2.4 window widths)
/** From each end of the east front to the porch: a pair, three threes and one alone (p91). */
export const GROUPS = [2, 3, 3, 3, 1];
export const OVER_DOOR = 1.45;                 // the three upper windows over the porch stand this far apart (p91)
export const END_WINDOWS = 7, END_STEP = 2.3;  // the end walls: single windows evenly spaced, a wide pier at each corner (252)
export const REVEAL = 0.25;                    // how far the glass stands behind the wall's face (assumed)
export const SKIN = 0.3;                       // the brick drawn before the glass

// Pale stone (252, p91): a band under the ground windows, one over them, a sill under each upper window, a
// block at the head of each wide pier, a band at the wall's top and a row of blocks under the eave.
export const SILL = 0.18;
export const HEAD_BAND = 0.35;                 // the band over the ground windows (p91: about as tall as a sill and a half)
export const FRIEZE = [8.45, 8.68];            // the band at the wall's top
/** Two rows of small blocks under the eave, the upper row set over the lower's gaps and standing further out (252). */
export const DENTIL = { y0: 8.68, y1: 8.86, y2: 9.04, w: 0.2, step: 0.4, out: 0.12, out2: 0.22 };

// ---- the roof (p91, 254, 252) --------------------------------------------------------------------------------
export const OVER = 1.0;                       // the eaves stand this far out (252: about a window's width)
/** The slopes hollow a little: [part of the run, part of the rise], eave to ridge (as 东大楼's). The third
 * level is where a wing's 歇山 end turns from a hip to an upright gable. */
export const PROFILE = [[0, 0], [0.25, 0.17], [0.41, 0.31], [0.663, 0.567], [1, 1]];
export const GABLE_LEVEL = 2;                  // PROFILE's level where the hip ends and the gable stands
export const RIB = 0.38;                       // the round tiles' rows are this far apart (as 东大楼's)
/** The high roof stands over the door between two upright gable walls: p91 has its ornaments 6.0 m each side
 * of the door's axis, about 0.3 m inside the gable walls. */
export const HIGH_HALF = 6.3;
/** Above the lower ridges' height the high roof's front rises this steeply to its ridge (as 东大楼's). */
export const HIGH_SLOPE = 0.92;

// ---- the entrance (p91, 254): a white stone porch on the middle of the east front with a small tiled roof ----
// p91: about 5.0 m wide; the lintel's top 4.6 m, the small roof's top 5.5 m; the door 1.9 m wide, 3.7 m tall.
export const PORCH = { half: 2.5, out: 1.0, top: 4.6, pier: 1.1, plinth: 0.8, door: 0.92, doorTop: 3.7, step: 0.15 };
