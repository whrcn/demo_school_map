// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-99814434), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-288.9, -697.7];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 学生第四、五、六餐厅 (WAY-99814434); the map's block is 10.8 m high (osm-levels, not measured)
  "WAY-99814434": { outer: [[-42.7, -17.2], [-32.1, 8.8], [-12.8, 0.6], [-8.5, 9.7], [-24.9, 23.8], [-17.1, 41.4], [24.8, 23.8], [21.7, 16.8], [24.4, 15.7], [27.5, 22.8], [44.8, 15.6], [40.8, 6.5], [37.3, 7.9], [26.9, -17.3], [10.1, -10.3], [7.0, -17.5], [20.2, -33.0], [16.3, -42.3]], holes: [], mapHeight: 10.8 },
};
export const OUTER = RINGS["WAY-99814434"].outer;
/** The outline's walls, in order: WALLS[k] runs from point Ak to A(k+1). */
export const WALLS = wallsOf(OUTER);

/** The east front: one straight line from A12 through A13 and A16 to A17 (the outline's own points lie on it to
 * 0.2 m). s is metres along it from A12 going north-north-west, d metres out of it (east-north-east). On it:
 * the glass block (s 0 to 27.3), the porch, a notch 18.2 m deep behind the line (s 27.3 to 44.4), and the north
 * block (s 44.4 to 54.3). The south block (A10, A11) stands 3.8 m in front of it. */
export const A12 = OUTER[12];
export const FRONT = frameOf(OUTER[12], OUTER[17]);
/** A point of the front's frame on the map: [x, z]. */
export const at = (s, d) => [A12[0] + s * FRONT.t[0] + d * FRONT.n[0], A12[1] + s * FRONT.t[1] + d * FRONT.n[1]];
export const S = { glass: 27.3, porch: [27.3, 44.4], north: 54.3, back: 35.0, notch: 18.2 };

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The door is the foot of the main stair on the east plaza (config). `pack.py ground` there (x 36.6, z -35.2):
 * the map's ground under the outline is 2.8 m below the door's at the lowest (the south slot) and 2.2 m above it
 * at the highest (the north-west corner, A17), so FOOT is at most -3.5. The east plaza is one level, so the
 * lower door of the glass block is at y = 0 too. */
export const FOOT = -3.5;
/** The three canteens, one a storey: the fourth at the plaza, the fifth and the sixth above. A canteen's storey
 * is tall: 5.0 m, so that the floors fall where the glass block's bands are seen (panorama 9, 42 to 44 m from
 * the glass: its foot +10.2 degrees, the floor band +15.3, its top +19.8, seen from the road 2.2 m below the
 * plaza: 7.0, 11.1 and 15.0 m above the plaza). */
export const FLOORS = [0, 5.0, 10.0];
/** The terrace in front of the porch, reached by the main stair: 30 steps of 0.15 m. Panorama 48 (about 30 m
 * away): the white plinth's top +6.4 degrees; the columns' feet +5.5. */
export const TERRACE = 4.5;
/** The glass block's grey band under its curtain wall, and the curtain's foot and head (panorama 9). */
export const BAND = 5.0, CURTAIN = [7.0, 14.8];
/** The underside of the deep roof slab that overhangs the east front, and the top of slab and parapets:
 * panorama 9, the slab's front edge from +21.4 to +24.6 degrees about 39 m away (15.1 and 17.3 m above the
 * plaza). */
export const SOFFIT = 15.0, TOP = 17.0;
/** The flat roof behind the parapets. */
export const ROOF = 16.0;
/** How far the slab stands out of the east front: as far as the south block does in the outline (3.76 m). */
export const OVER = 3.7;
/** The glass canopy over the porch, under the slab's beams (panorama 48: about two thirds up the columns). */
export const CANOPY = 13.6;
/** The skin of every grey wall: metres into the outline from its line. */
export const SKIN = 0.45;

/** The stretch a to b less the stretches in `holes`: what is left, in order. */
export function cut(a, b, holes) {
  let out = [[a, b]];
  for (const [h0, h1] of holes) {
    out = out.flatMap(([x0, x1]) => (h1 <= x0 || h0 >= x1 ? [[x0, x1]] : [[x0, Math.min(x1, h0)], [Math.max(x0, h1), x1]].filter(([p, q]) => q - p > 1e-6)));
  }
  return out;
}
