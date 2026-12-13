// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
//
// The references (outside the repository, docs/ART_BIBLE.md):
//   152  Commons photograph 152 (the east front straight on, in snow). Its scale comes from the front's width,
//        which is the outline's east side, 18.56 m: about 77 px a metre on the 1540 px copy (c/152_zoom.jpg).
//        Its six risers (0.9 m) give the same scale. Heights above the tower's face are read with the camera
//        put about 25 m off (a usual lens: the front fills about 0.7 of the picture), for parts set back.
//   100  Commons photograph 100 (the east front from a little to the left, in summer).
//   255  Commons photograph 255 (the east front and the north side from the north-east, in snow): the main roof
//        a long hip-and-gable roof with a gable at each end.
//   wiki zh.wikipedia.org, 金陵大学旧址: built 1917 to 1918 to the design of Perkins & Fellows of Chicago; two
//        storeys above ground; brick and timber; "the main span a hip-and-gable roof, the side spans gabled
//        roofs, round tiles"; the walls of bricks from the Ming city wall.

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778619), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16774.4, -6828.8];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 大礼堂 (WAY-88778619); the map's block is 6.5 m high (estimated, not measured)
  "WAY-88778619": { outer: [[-19.4, -6.7], [-17.0, 11.6], [19.5, 6.8], [17.1, -11.6]], holes: [], mapHeight: 6.5 },
};
// The outline is a plain rectangle, 36.8 by 18.6 m, its long way turned 7.5 degrees from east. The hall's front is
// its east end (the short side): the main roof's gable faces the front in 152 and 100, so the ridge runs the long
// way. Everything is drawn inside it but the entrance steps and the eaves.

// ---- heights, metres above the ground at the foot of the entrance steps (y = 0); all estimated ---------------
/** The walls go down to here. `pack.py ground` at the door (20.3, -2.6): the map's ground there is 26.5 m; under
 * the outline's corners it is -0.0, -1.4, -0.6, +0.6 m against it; it printed "FOOT at most -2.0". */
export const FOOT = -2.0;
/** The door's sill, at the top of the entrance steps: six risers of 0.15 m (152: 0.9 m by its scale). */
export const FLOOR = 0.9;

// ---- the plan, in the building's own frame (shapes.js): s along the long way, out of the east front; c across
// it, to the north. The east front's towers stand on the outline's east side, s = HD. -------------------------
/** The nave: its side walls stand NAVE from the axis. Under the main roof; its eaves are 15.8 m wide, about
 * 0.85 of the front's width (152, 100). */
export const NAVE = 6.9;
/** The nave's front wall with the doors, set back between the two towers (100: the right aisle's end is hidden
 * behind the right tower; 152: the towers' gables stand before the main eaves). */
export const RECESS = 2.0;
/** The two towers either side of the doors: from TOWER.c0 to TOWER.c1 from the axis (152: 3.3 m wide, the
 * doors' bay 7.4 m), TOWER.depth deep (assumed: no picture shows their sides clearly). */
export const TOWER = { c0: 3.7, c1: 7.0, depth: 3.2 };
/** The aisles' east ends stand this far behind the towers' faces (100, from a little left of the axis: the right
 * aisle's end window is hidden behind the right tower; 152: the towers' sides do not show, so not much). */
export const WING_BACK = 1.0;

// ---- heights -------------------------------------------------------------------------------------------------
/** The doors (152: three, 1.58 m wide, 2.4 m apart, 2.8 m tall over the sill). */
export const DOOR = { w: 1.58, step: 2.4, top: FLOOR + 2.8 };
/** The pale lintel band over the doors, and the small tiled roof over them (152: its eaves 4.0 m, its top
 * against the wall 5.15 m; it stands out about 1.3 m, assumed). */
export const LINTEL = [3.75, 4.05];
export const CANOPY = { eave: 4.0, top: 5.15, out: 1.3, half: 3.95 };
/** The three windows over the doors' roof (152: 1.33 m wide, 2.0 m apart, 5.4 to 6.7 m), and the pale band over
 * them under the main eaves (6.7 to 7.0 m). */
export const UPPER = { w: 1.33, step: 2.0, y0: 5.4, y1: 6.7 };
export const WALL_TOP = 7.0;
/** The towers: brick up to 5.3 m, a pale cornice to 5.6 m, a pale gable over it whose sides stand to 6.9 m
 * and whose top is 7.9 m, with a round panel in it; tiled roofs on its slopes (152, 100). */
export const TOWER_H = { brick: 5.3, cornice: 5.6, eave: 6.9, apex: 7.9, disc: 6.35, discR: 0.42 };
/** The aisles: their walls stand to 5.3 m with a pale band at 4.5 to 4.7 m (152: the ends either side of the
 * towers, the wall's head 5.3 to 5.5 m); a lean-to roof rises from their eaves to 7.0 m against the nave, just
 * under the main eaves (152: the end's tiled hip reaches about 6.9 m; beside a render from about where 152 was
 * taken, the hip read too low at 6.85 m). */
export const AISLE = { top: 5.3, band: [4.5, 4.7], high: 7.0, over: 0.5 };
/** The aisles' windows (152: one in each east end, 1.2 m wide, 1.7 to 3.1 m, a pale lintel band over it). On the
 * sides and the back no picture shows them: they are set by the same rule, one every BAY. */
export const WIN = { w: 1.2, y0: 1.7, y1: 3.1 };
export const BAY = 3.6;

/** The main roof: hip-and-gable, dark grey round tiles. `over`: the eaves stand this far out of the walls.
 * `y`: the eaves' edge (152: 7.1 to 7.4 m). `rise`: the tiles' top under the ridge above the eaves' edge (152: the
 * gable's top about 12.0 m with its ridge). `end`: the gables stand this far in from the eaves' ends (152: the
 * gable's foot 6.5 m wide, at about 9.0 m). `ridge`: the ridge's own height. `lift`: the corners' turn-up. */
export const ROOF = { over: 1.0, y: 7.35, rise: 4.2, end: 3.8, ridge: 0.5, lift: 0.9 };

// ---- walls ---------------------------------------------------------------------------------------------------
/** The brick skin's thickness, and how far the glass behind every wall stands inside the wall's face. */
export const SKIN = 0.45, GLASS_IN = 0.3;
