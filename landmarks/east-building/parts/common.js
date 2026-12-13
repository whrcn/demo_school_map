// The East Building (东大楼), Gulou campus: its outline, its frame and its sizes.
// Frame: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nothing here is measured on site. Each size says what it was read from:
//   168   Commons photograph 168 (the west front, frontal, in snow). Its scale comes from the 53 m wall.
//   101   Commons photograph 101 (the west front from the north-west, in summer).
//   p91   panorama 91 (the west front from the lawn, on the door's axis, about 46 m off).
import { frameOf } from "../../kit/plan.js";

export const CENTRE = [-16678.4, -6764.3];
export const RINGS = {
  // A: 东大楼 (WAY-88778615); the map's block is 10 m high (estimated, not measured)
  "WAY-88778615": { outer: [[-13.8, -25.3], [-7.0, 27.3], [11.9, 24.9], [9.3, 4.8], [15.4, 4.0], [13.3, -12.2], [5.3, -11.2], [3.2, -27.5]], holes: [], mapHeight: 10 },
};
export const RING = RINGS["WAY-88778615"].outer;

// The lowest ground under the outline is 2.8 m below the door's (pack.py ground). Walls go down to here.
export const FOOT = -3.5;

// The building's own frame. The west front runs from the outline's first point to its second.
// s: metres along the west front from its north end. d: metres into the building from the west front.
const WEST = frameOf(RING[0], RING[1]);
export const T = WEST.t;                       // along the west front, to the south
export const E = [-WEST.n[0], -WEST.n[1]];     // into the building, to the east
export const LENGTH = WEST.l;                  // 53.04 m
/** The map point [x, z] at s along the west front and d into the building. */
export const plan = (s, d) => [RING[0][0] + s * T[0] + d * E[0], RING[0][1] + s * T[1] + d * E[1]];
/** The point [x, y, z] at s, d and height y. */
export const at = (s, d, y) => [RING[0][0] + s * T[0] + d * E[0], y, RING[0][1] + s * T[1] + d * E[1]];

// The outline in that frame: three blocks in a row. The middle block is deeper (it stands out at the back).
export const NORTH_END = 16.45;                // the north wing: s from 0 to here
export const SOUTH_START = 32.8;               // the south wing: s from here to LENGTH
export const DEPTH_NORTH = 17.15;
export const DEPTH_MIDDLE = 25.2;
export const DEPTH_SOUTH = 19.06;

// The door: in the middle of the west front (168, 101, p91).
export const AXIS = 26.5;                      // s of the door's axis
export const DOOR = plan(AXIS, 0);

// Heights above the ground at the door.
export const EAVE = 12.2;                      // the eave's edge. 168: 12.3 m. p91: 1.6 + 45 x tan 13.3 deg = 12.2 m
export const WALL_TOP = 12.06;                 // the brick ends under the eave (168)
export const RIDGE = 18.6;                     // the top of the two lower ridges. 168: 18.3 to 18.7 m. 101: 18.6 to 19.2 m. p91: 17.9 to 18.8 m
export const HIGH_RIDGE = 23.6;                // the top of the middle roof's ridge. 168: 23.6 to 24.6 m. 101: 23.6 to 24.7 m. p91: 22.5 to 23.3 m
export const RIDGE_BAND = 0.55;                // a ridge is a dark upright band this high on the tiles (168: 0.6 to 0.7 m)
export const ORNAMENT = 1.6;                   // a ridge's end ornament stands this far above the ridge (168: about 1.7 m tall, as wide)
// Three rows of windows (168): [sill, head]. A storey is about 3.9 m. The ground floor is about 0.6 m up.
export const ROWS = [[1.6, 3.85], [5.57, 7.73], [9.43, 11.63]];

// The west front's windows (168): bays 3.5 m apart, six wide windows a side, three narrow ones over the door.
export const BAY = 3.5;
export const FIRST_BAY = 4.95;                 // the first wide window's centre from the door's axis
export const WIDE = 1.83;
export const NARROW = 1.0;
export const NARROW_STEP = 1.54;
export const REVEAL = 0.27;                    // how far the glass stands behind the wall's face (assumed)
export const SKIN = 0.3;                       // the brick drawn before the glass

// The stone on the wall (168): a lintel block over each middle window, a band over the ground windows,
// a sill block under each window, a band under the ground windows, small blocks near the wall's top.
export const LINTEL = 0.3;
export const SILL = 0.2;

// The roof. One eave all round. The west slope is one surface for the whole front (168, 101).
export const OVER = 0.8;                       // the eaves stand this far out from the walls (assumed: not seen side on)
export const RIDGE_D = 9.0;                    // d of the lower ridges: about the middle of the two wings
export const HIP = 5.0;                        // a lower ridge ends this far in from its end wall (168)
export const VERGE = 0.25;                     // the middle roof stands this far over its two gable walls (assumed)
// The middle roof stands over the door, not over the outline's middle block: p91 has its two ridge ornaments
// 7.15 degrees each side of the door, and 168 has its edge about 7.1 m from the door's axis.
export const HIGH_HALF = 7.0;                  // from the door's axis to each of its gable walls
// The slopes hollow a little, as 168 shows on the hip: [part of the run, part of the rise], eave to ridge.
export const PROFILE = [[0, 0], [0.306, 0.212], [0.663, 0.567], [1, 1]];
export const HIGH_SLOPE = 0.92;                // the middle roof's slope above the lower ridges' level
export const SKIRT_SLOPE = 0.6;                // the small roof over the part of the middle block north of the high roof
export const RIB = 0.38;                       // the round tiles' rows are this far apart (168: about 20 in 7.5 m)

// The entrance (168): a white stone porch in the middle of the west front with a small tiled roof on it.
export const PORCH = { half: 2.65, out: 0.9, top: 5.05, pier: 1.2, plinth: 1.15, lintel: 4.3, door: 1.05, doorTop: 3.9, step: 0.3 };
