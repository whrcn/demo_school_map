// The sizes every part shares (the lead's file). Each says where it comes from. Nanjing has no LiDAR that
// anyone can open: the plan is OpenStreetMap's outline of the building, and every height is estimated from
// photographs (docs/CONTRACT.md, "Frame and sizes"), so every number here marked "estimated" is that.

/** The building's centre on the campus map (public/data/nju/campus.json, RELATION-14737621), map metres east
 * and north of the campus origin. The model's frame is the map's about this point: x east, z south. */
export const CENTRE = [178.2, -375.3];

/** A map point [east, north] in the model's frame [x, z]. */
export const P = ([e, n]) => [e - CENTRE[0], -(n - CENTRE[1])];

// OpenStreetMap's outline (© OpenStreetMap contributors, ODbL), map metres: the outer ring o0..o21 and the
// ring round the court i0..i16.
const OUTER = [
  [106.1, -338.9], [110.2, -366.8], [120.9, -370.2], [122.8, -380.5], [112.8, -381.6], [120.6, -435.0],
  [152.0, -431.2], [159.3, -429.0], [166.4, -423.7], [171.9, -415.6], [175.3, -408.4], [194.0, -404.8],
  [202.1, -411.0], [210.4, -414.2], [220.9, -417.1], [236.0, -417.3], [251.7, -415.3], [235.5, -318.8],
  [205.1, -323.6], [199.0, -335.2], [185.9, -337.6], [186.9, -326.4],
];
const INNER = [
  [194.2, -345.8], [189.0, -360.2], [186.7, -372.8], [185.9, -385.7], [188.3, -395.8], [175.5, -397.9],
  [171.9, -387.9], [164.6, -382.1], [154.3, -379.0], [133.2, -379.2], [132.0, -371.9], [146.0, -371.2],
  [159.3, -369.5], [169.0, -366.1], [175.0, -361.8], [180.7, -354.7], [183.8, -347.5],
];
/** The outline's points by name ("o5", "i12"), in the model's frame. */
export const PT = Object.fromEntries([...OUTER.map((p, k) => [`o${k}`, P(p)]), ...INNER.map((p, k) => [`i${k}`, P(p)])]);

// ---- heights, metres above the plaza at the foot of the grand steps (y = 0); all estimated ---------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. */
export const FOOT = -2;
/** Each material's solids end a little lower than the last one's, so that no two materials' bottoms share a
 * plane under the ground (the faces check counts those too). */
const FEET = ["glass", "screenGrey", "grey", "claddingPale", "screenSilver", "glassGreen", "glassPale", "screenBlack"];
export const footOf = (material) => FOOT - 0.03 * FEET.indexOf(material);
/** Five storeys, counted on the west and east faces (the pale band at the top of each). */
export const STOREYS = 5;
/** A storey's height: the parapets stand about 24 m above the plaza (angles in four panoramas, ±2 m). */
export const STOREY = 4.8;
/** The parapets of the three blocks. */
export const TOP = STOREYS * STOREY;
/** The platform at the top of the grand steps, the entrance box's floor and the court's: the second storey's. */
export const PLAT = STOREY;
/** The entrance box's top: about two thirds of the blocks' height, seen from the south. */
export const ENT_TOP = 3.5 * STOREY;
/** The glass links' tops, one storey below the parapets (the west link, seen from the west). */
export const LINK_TOP = 4 * STOREY;

// ---- walls ----------------------------------------------------------------------------------------------
/** The stone skin's thickness, and how far the glass behind it stands inside the outline. */
export const SKIN = 0.45, GLASS_IN = 0.4;
/** The pale band at the top of each storey of a stone face: its height, and how far it stands out. */
export const BAND = 0.55, BAND_PROUD = 0.03;
/** A slit window: its width (glass, then a red-brown panel), and its foot and head above the floor. */
export const SLIT = { glass: 0.85, panel: 0.45, foot: 0.7, head: 3.7 };
/** The fins of the curved walls: spacing, width along the wall, depth. Estimated (under a metre apart). */
export const FIN = { step: 0.6, width: 0.1, depth: 0.32 };
/** The funnel's two walls lean: at the funnel's mouth each stands this far further south for every metre down
 * from the parapet, and not at all where it meets the west link (the west view: the right wall's near edge
 * moves 3.7 degrees at 42 m over about 17 m of height). The outline is taken as the parapets'. */
export const FUNNEL_LEAN = 0.16;
/** The funnel walls' level lines: the height of a course (about twenty lines a storey are seen from the west). */
export const COURSE = 0.3;
/** The pale wall's upright panels: their width, and the joint between two. Estimated (fine upright joints). */
export const PANEL = { width: 0.75, joint: 0.03 };

// ---- the three blocks and the three links ---------------------------------------------------------------
// Each block is a list of runs round its plan, anticlockwise on the map (so that outward is to the right of
// the way a run goes). A run's kind says what its wall is:
//   "stone": grey stone with a pale band a storey and slit windows;   "blank": the same with no window (the
//   funnel's slanting walls, and where a link meets the block);   "fins": upright fins before glass, on a
//   curve through the run's points;   "pale": the plain pale wall that carries the building's name.
// `kinds` gives a kind to each stretch of a curved run. `recess` sets a stretch of the top storeys back from the
// face (metres along the run's first stretch, storeys counted from 0, `depth` into the block). `funnel` marks a
// funnel wall and says which of its ends is at the funnel's mouth; `mouth` marks the end of a west face that
// meets it there: both move with FUNNEL_LEAN. `lean` makes the fins of a curved run lean along it (metres along
// the wall for each metre up, the tops toward the run's start), and `stone` covers the run's start with stone
// up to an edge that leans the same way (metres along the run at the plaza's level).
export const BLOCKS = {
  // north-west
  nw: [
    { kind: "stone", pts: ["o0", "o1"], mouth: "end" },
    { kind: "blank", pts: ["o1", "o2"], funnel: "start" },
    { kind: "blank", pts: ["o2", "i10"] },
    { kind: "fins", pts: ["i10", "i11", "i12", "i13", "i14", "i15", "i16"] },
    { kind: "blank", pts: ["i16", "o20"] },
    { kind: "stone", pts: ["o20", "o21", "o0"] },
  ],
  // south-west
  sw: [
    { kind: "blank", pts: ["o3", "o4"], funnel: "end" },
    { kind: "stone", pts: ["o4", "o5"], mouth: "start" },
    { kind: "stone", pts: ["o5", "o6"] },
    // from the south: the stone goes on past o6 to an edge that leans (about 9.5 m along at the plaza, 3 m at
    // the parapet, read from 155 m away), and the fins lean with it
    { kind: "fins", pts: ["o6", "o7", "o8", "o9", "o10"], lean: 0.27, stone: 9.5 },
    { kind: "blank", pts: ["o10", "i5"] },
    { kind: "fins", pts: ["i5", "i6", "i7", "i8", "i9"] },
    { kind: "blank", pts: ["i9", "o3"] },
  ],
  // east
  e: [
    { kinds: ["fins", "fins", "fins", "fins", "pale"], pts: ["o11", "o12", "o13", "o14", "o15", "o16"] },
    // the recess in the east face: about N -376 to -357 on the map, its top two storeys a glass wall set back
    // behind a terrace (seen from the east: the side wall's width against the recess's gives about 8 m)
    { kind: "stone", pts: ["o16", "o17"], recess: { from: 39.9, to: 59.1, storeys: [3, 4], depth: 8 } },
    { kind: "stone", pts: ["o17", "o18", "o19"] },
    { kind: "blank", pts: ["o19", "i0"] },
    { kind: "fins", pts: ["i0", "i1", "i2", "i3", "i4"] },
    { kind: "blank", pts: ["i4", "o11"] },
  ],
};

/** The links, each [a, b, c, d]: a to b and c to d are its two glass faces, the other two sides meet blocks. */
export const LINKS = {
  west: ["o2", "o3", "i9", "i10"],      // at the back of the funnel on the west, over an open passage
  entrance: ["o10", "o11", "i4", "i5"], // the glass box at the top of the grand steps
  north: ["o19", "o20", "i16", "i0"],   // no photograph shows it: drawn as the west one, down to the ground
};

// ---- the steps and the court (all estimated: the south front from the plaza, the court from inside it) --
/** The grand flight: risers and treads, and where its top edge and its sides run (model x, z). */
export const STEPS = { rise: 0.15, tread: 0.35, top: 37.5, right0: 28, spread: 1.1 };
/** The terraces before the east block's fin wall: how far each stands out from the wall, and its height. */
export const TERRACES = [[3.5, PLAT], [7, (PLAT * 2) / 3], [10.5, PLAT / 3]];
/** The court's west stem goes down to the passage under the west link: the flight's top and foot (x). */
export const STEM = { top: -24, foot: -24 - (PLAT / 0.15) * 0.35 };
/** The entrance box stands this far out of the line o10 to o11, between the two wings' curved walls (from the
 * plaza it is about 24 m wide, wider than the 19 m between o10 and o11), and its doors stand in a white
 * portal this wide, high and deep at the middle of its front. */
export const ENTRANCE = { out: 3, door: { width: 8.5, height: 3.2, depth: 1.5 } };
/** The court's north arm is open to the storey below (a sunk garden with trees, seen from inside the court);
 * its floor stops at this line, from the north-west block's wall to the east block's (model x, z; estimated). */
export const VOID_EDGE = [[-14, -7.6], [-14, -1], [8.3, 1.5]];
/** A balustrade's height (glass with a steel rail, round the sunk garden and beside the stem's flight). */
export const RAIL = 1.1;
