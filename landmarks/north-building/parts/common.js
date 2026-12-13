// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778620), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16736.5, -6723.9];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 北大楼 (WAY-88778620); the map's block is 10 m high (estimated, not measured)
  "WAY-88778620": { outer: [[29.0, -15.6], [-32.2, -6.8], [-29.0, 15.5], [32.2, 6.7]], holes: [], mapHeight: 10 },
};
// The outline is coarse: a plain rectangle, 61.8 by 22.5 m, turned 8.2 degrees. The building is a long body
// with a square tower standing out of the middle of its south front. Both are drawn inside the rectangle: the
// tower's south face on the outline's south side, the body's south wall PROJ behind it, the other three walls
// on the outline. The eaves and the entrance steps go past it.

// ---- heights, metres above the ground at the foot of the entrance steps (y = 0); all estimated --------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse.
 * `pack.py ground` at the door (2.7, 18.8), the foot of the entrance steps: the map's ground there is 31.8 m;
 * under the outline's corners it is +1.6, -0.1, -2.2, +0.4 m against it; it printed "FOOT at most -3.0". */
export const FOOT = -3;
/** The main floor, at the top of the entrance steps: twenty risers of 0.15 m. The steps and the basement's
 * stone base with its windows are seen in Commons 124 and 178 and panorama 91 (a ramped path, then a flight
 * up to the door; the door's sill reads about 3 to 4 m over the lawn's edge there); the risers are estimated. */
export const FLOOR = 3.0;
/** A storey of the body. Two storeys over a basement: counted in Commons 189, and trip.com's page on the
 * building says two storeys above ground and one below, 3,473 m² (the outline's 1,390 m² times two and a half).
 * The eaves stand about 9 to 10 m above the door's sill in panorama 91 (elevation 19.5 degrees at 42 m, the
 * sill at 7.7 degrees at 38.5 m): two storeys of 4.4 m and the wall's head. */
export const STOREY = 4.2;
/** The top of the body's walls, under the eaves. */
export const WALL_TOP = FLOOR + 8.6;

/** The body's roof: hip-and-gable (xieshan), dark grey round tiles. `over`: the eaves stand this far out of the
 * walls. `drop`: the eaves' edge below the wall's top. `rise`: the tiles' top under the ridge above the eaves'
 * edge. Panorama 91 gives 9.6 m (the ridge at 24.7 degrees, about 52 m away, but the panorama's place is
 * uncertain by 10 m or more); Commons 54 and 189, set beside renders from about where they were taken, give
 * the roof from eaves to ridge as 0.6 to 0.75 of what an 8.2 m rise draws, and Commons 137 about the same as
 * 8.2 m: 7.2 m is between them (an average pitch of 33 degrees). `end`: the gables stand this far in from the
 * eaves' ends (the ridge's ornaments at bearings 328.6 and 25.1, the eaves' corners at 316.3 and 33.4, in
 * panorama 91). `ridge`: the ridge's own height. `lift`: how far the eaves' corners turn up. */
export const ROOF = { over: 1.3, drop: 0.45, rise: 7.2, end: 4.7, ridge: 0.7, lift: 0.8 };

/** The tower: square, five storeys (counted in Commons 189; trip.com's page on the building says five), in the
 * middle of the south front. Its width:
 * 14.4 degrees of bearing at 38.5 m in panorama 91 (9.7 m). `proj`: how far it stands out of the body's south
 * wall (about a third of its depth, Commons 54 and 189). `top`: its walls' top under the eaves: the eaves'
 * underside stands at 38.3 degrees at 37 m in panorama 91 (24 m above the sill); Commons 137 and 54 show the
 * tower's eaves about twice as high as the body's (23 m above the ground); 24.2 m is between them, five
 * storeys of 4.35 m above the main floor. */
export const TOWER = {
  width: 9.6, depth: 9.6, proj: 3.2, top: FLOOR + 21.1,
  // its tiled eaves: a skirt on all four sides whose corners turn up strongly (Commons 124, 175, panorama 91)
  over: 1.5, drop: 0.3, run: 3.7, rise: 1.7, lift: 1.2,
  // the roof on it: two ridges that cross (shizi ji), a gable to each side; the gables are about 0.55 of the
  // tower's width and 3 m high (panorama 91, Commons 124)
  gable: 2.4,
};

// ---- walls ---------------------------------------------------------------------------------------------------
/** The brick skin's thickness, and how far the glass behind every wall stands inside the wall's face. */
export const SKIN = 0.45, GLASS_IN = 0.3;
/** The basement: a base of stone blocks up to `base`, then a pale stone band up to the main floor (Commons 178,
 * where the band carries the year 1919, which is not drawn). */
export const BASE = 2.5;
/** The windows: a bay's width along the wall (ten windows to each side of the tower in the upper storey of the
 * south front, Commons 189: 2.5 m), a window's width, and its sill and head above its storey's floor. */
export const BAY = 2.5;
export const WIN = { w: 1.35, sill: 1.0, head: 3.3 };
/** The basement's windows, directly under the pale band (Commons 178). */
export const BASEMENT = { y0: 1.2, y1: 2.26 };
