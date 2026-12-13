// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-99814405), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-256, -90];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 学生第八餐厅、第九餐厅、清真餐厅、 (WAY-99814405); the map's block is 10.8 m high (osm-levels, not measured)
  "WAY-99814405": { outer: [[-40.3, -22.6], [-13.7, 44.0], [40.4, 22.7], [13.8, -43.9]], holes: [], mapHeight: 10.8 },
};
export const OUTER = RINGS["WAY-99814405"].outer;
/** The outline's walls, in order: WALLS[0] the west-south-west face (A0 to A1), WALLS[1] the front (A1 to A2,
 * facing south-south-east, on the plaza), WALLS[2] the east-north-east face (A2 to A3), WALLS[3] the back. */
export const WALLS = wallsOf(OUTER);

/** The front: the line A1 to A2 (58.1 m), the front edge of the deep roof slab over the porch. s is metres along
 * it from A1 (west) going east-north-east, d metres out of it (negative: into the building). The outline is a
 * near rectangle: its side walls lean 0.3 to 0.4 m off square to the front over their 71.7 m. */
export const A1 = OUTER[1];
export const FR = { ...frameOf(OUTER[1], OUTER[2]), p: OUTER[1] };
export const LEN = FR.l;
/** A point of the front's frame on the map: [x, z]. */
export const at = (s, d) => [A1[0] + s * FR.t[0] + d * FR.n[0], A1[1] + s * FR.t[1] + d * FR.n[1]];
/** The frame of a face standing across the front at s, looking east-north-east (+s); along it u = -d. */
export const sideE = (s) => ({ p: at(s, 0), t: [-FR.n[0], -FR.n[1]], n: FR.t });
/** The frame of a face standing across the front at s, looking west-south-west (-s); along it u = d. */
export const sideW = (s) => ({ p: at(s, 0), t: FR.n, n: [-FR.t[0], -FR.t[1]] });

/** The porch under the slab, read from panorama 62. Its place is fitted to the bearings of the slab's two ends
 * (A1 at 274.8 and A2 at 53.5 degrees as cut) and to their tops seen at the same height: 10.6 m out of the front
 * at s 32.2 (x 20.1, z 42.1 on the plan), about 6 m from where it was recorded; its heading reads 8 degrees high.
 *  - red: the red-tiled block at the west end, s 0 to 12, its front 3 m behind the slab's edge (its corners at
 *    279.5 and 290.2 degrees; its return into the porch is seen to 12 m deep);
 *  - cols: the three square white columns along the front (bearings 307.0, 340.3 and 15.0), 1.2 m square;
 *  - east: the grey block at the east end, its front flush with the slab's edge from s 49.6 (its corner at 44.8
 *    degrees) to A2, and its inner face, with a door, along the porch at s 49.6 (seen to 18 m deep);
 *  - back: the canteens' front behind the stair, 18 m behind the slab's edge; glass: their glazed front west of
 *    the stair, 11 m behind it, over a walk on the plinth (the red block's return is seen to 12 m deep beside it);
 *  - plinth: the grey stone front of the terrace west of the stair, 3.5 m behind the slab's edge; a low dark
 *    opening in it from s 24.6 to 30.5 (bearings 318 to 340);
 *  - stair: from the plaza up to the terrace, from the middle column to the grey block. */
export const S = { red: 12, redFront: -3, cols: [22.4, 31.0, 38.8], col: 1.2, colD: [-2.0, -0.8], east: 49.6, back: -18, glass: -11, plinth: -3.5, garage: [24.6, 30.5], stair: [31.0, 49.6] };

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The door is the foot of the main stair on the plaza (config). `pack.py ground` there (x 23.8, z 29.2): the
 * map's ground under the outline is 2.8 m below the door's at the lowest (the west corner, A1) and 0.7 m above it
 * at the highest, so FOOT is at most -3.5. */
export const FOOT = -3.5;
/** The slab's top, the top of the building (nothing is seen above it): panorama 62, from the fitted place, the
 * top edge at +49.8 degrees 10.6 m away (14.1 m), the east corner of the front at +30.9 degrees 20.3 m away
 * (13.7 m); the two ends are fitted to the same height. Panorama 62's plaza is level with the stair's foot (the
 * plinth's foot reads 0.1 m over the camera's ground). No panorama 40 m or more away shows it: 43 sees only the
 * slab's top edge over a garden wall, from a sunken court below the plaza, its place not fitting the bearings. */
export const TOP = 14.0;
/** The slab's lower edge, the soffit of the porch: panorama 62 reads it 2.0 to 2.4 m under the top at both ends
 * (11.9, 11.6 and 10.3 m) and 4.1 m under it straight ahead (10.5 m), where the fascia also looks deepest beside
 * the columns; the panorama's stitching bends its lines, so a value between is taken. The red block's three
 * storeys of windows fit under it, 3.5 m each. */
export const SOFFIT = 10.6;
/** The flat roof behind the parapet (not seen: the parapet's height is by rule). */
export const ROOF = 13.3;
/** The terrace before the canteens' glazed front, reached by the stair: panorama 62, the plinth's top at +6.0
 * and +5.9 degrees, 15 and 21 m away: 3.2 and 3.8 m. 23 steps of 0.15 m. */
export const TERRACE = 3.45;
/** The landing of the stair's lower flight (three steps). */
export const LANDING = 0.45;
/** The red block's floors (three storeys of windows under the soffit, panorama 62), and the canteens' behind the
 * glazed front: the terrace and one more (two storeys of glass under the soffit). */
export const RED_FLOORS = [0, 3.5, 7.0];
export const FLOORS = [TERRACE, 7.0];
/** The skin of every wall: metres into the outline from its line. */
export const SKIN = 0.45;

/** The stretch a to b less the stretches in `holes`: what is left, in order. */
export function cut(a, b, holes) {
  let out = [[a, b]];
  for (const [h0, h1] of holes) {
    out = out.flatMap(([x0, x1]) => (h1 <= x0 || h0 >= x1 ? [[x0, x1]] : [[x0, Math.min(x1, h0)], [Math.max(x0, h1), x1]].filter(([p, q]) => q - p > 1e-6)));
  }
  return out;
}
