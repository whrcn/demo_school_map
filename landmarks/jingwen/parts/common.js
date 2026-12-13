// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
//
// The building is four masses on the plan (docs/ART_BIBLE.md): the glass tower on the south front (TOWER), cut
// by a sloping dark band; the fan-roofed hall west of it (HALL); the dark grey wedge east of it, whose roof
// climbs eastward to the framed cube at the east end (EAST); and the lower block behind them on the north
// (BACK), which no photograph shows well.
import { wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-99814435), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-47.5, -407.1];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 敬文学生活动中心 (WAY-99814435); the map's block is 36 m high (osm-levels, not measured)
  "WAY-99814435": { outer: [[-41.6, -37.1], [-71.7, -4.3], [-32.6, 33.9], [-25.3, 20.6], [-14.3, 34.0], [16.7, 33.9], [12.6, 21.6], [27.6, 29.6], [28.9, 27.1], [67.1, 47.7], [61.1, 41.4], [75.9, 20.0], [68.8, 0.7], [40.5, -6.1], [43.7, -11.0], [-5.3, -40.5], [-6.1, -39.6], [-22.7, -52.4], [-23.7, -51.1], [-24.8, -51.9]], holes: [], mapHeight: 36 },
  // B: 敬文学生活动中心 (WAY-1584012239); the map's block is 36 m high (osm-levels, not measured). It fills the
  // notch A2-A3-A4 of A and stands out 11 m south of A's front: the tower's south-west prow.
  "WAY-1584012239": { outer: [[-32.1, 33.0], [-11.7, 44.8], [-8.6, 40.0], [-25.3, 20.6]], holes: [], mapHeight: 36 },
};
const A = RINGS["WAY-99814435"].outer, B = RINGS["WAY-1584012239"].outer;

// ---- the plan cut into the four masses (each anticlockwise on the map) ----------------------------------------
/** Where the tower ends on the north: its east face (A5-A6) carried on 8 m north (T6), and a line west from
 * there to the tower's west side (T7). Estimated: panorama 59 sees the tower's east face about 20 m deep. */
export const T6 = [10.1, 14.0], T7 = [-22.0, 14.0];
/** The tower's rear, full-height part begins 10 m behind the A4-A5 front: R_W and R_E on its west and east sides. */
export const R_W = [-27.3, 24.0], R_E = [13.4, 24.0];
/** The tower: B's prow (B0, B1, B2), A's front A4-A5 and its east face A5-A6. */
export const TOWER = [B[0], B[1], B[2], A[4], A[5], A[6], T6, T7];
/** Its front part, under the sloping band, and its rear part, full height. */
export const FRONT = [B[0], B[1], B[2], A[4], A[5], R_E, R_W];
export const REAR = [R_W, R_E, T6, T7];
/** The fan-roofed hall: A0, A1, A2, B0 and the tower's west corner. */
export const HALL = [A[0], A[1], A[2], B[0], T7];
/** The wedge and the cube: A6 to A13 and the tower's north-east corner. */
export const EAST = [A[6], A[7], A[8], A[9], A[10], A[11], A[12], A[13], T6];
/** The block behind, on the north: the rest of A. */
export const BACK = [T7, T6, A[13], A[14], A[15], A[16], A[17], A[18], A[19], A[0]];

/** The walls of a ring, each with the index of its first point. */
export const wallsOfRing = (ring) => wallsOf(ring).map((w, k) => ({ ...w, k }));

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The door is the tower's main entrance, under its colonnade on the A4-A5 front. `pack.py ground` there
 * (x 1.0, z 33.5): the map's ground under the outlines is 3.0 m below the door's at the lowest (A1) and 1.3 m
 * above it at the highest (A9), so FOOT is at most -4.0. */
export const FOOT = -4.0;

/** The tower: ten storeys ("十楼", the tenth floor, holds the university's counselling centre), a tall lobby and
 * nine office storeys of 3.6 m. Panorama 85 (128 m from the south-west face): its top +16.5°, its foot +1.0°,
 * so 35.7 m from foot to top; panorama 59 (about 70 m from the east face): top +30.5°, foot +3.5°, 37 m. */
export const LOBBY = 5.4, STOREY = 3.6, STOREYS = 10;
/** The rear part's roof (the tenth storey's top and a parapet) and the front part's highest point under the band. */
export const REAR_TOP = LOBBY + (STOREYS - 1) * STOREY + 1.2; // 39.0
export const FRONT_MAX = 36.0;
/**
 * The band's slope: the top of the tower's front part is a plane that falls south-eastward. Panorama 85: it
 * leaves the south-west face's top at its west corner (B0, about 36 m), reaches the prow (B1) at +11°, about
 * 24 m, and ends at the front's east end (A5) at +7.6°, about 18 m. The plane through those three heights.
 */
export const bandTop = (x, z) => Math.min(FRONT_MAX, 39.4 - 0.381 * x - 0.443 * z);
/** The dark band: how far it reaches down from the front part's top, and how far it stands proud of the glass. */
export const BAND = { depth: 4.5, proud: 0.6, over: 0.35 };

/**
 * The fan-roofed hall. Panorama 85: its top rises from about 6 m at its west end (A1) to about 14 m beside the
 * tower; its south-west face is a great sloping roof, fanned with ribs, coming down low over the A1-A2 side
 * (panorama 68, near). u is metres along A1-A2 from A1, v metres in from that line.
 */
export const HALL_EAVE = 4.5, HALL_PITCH = 0.47, HALL_TOP = [6.0, 14.0];
const H1 = A[1], HU = [(A[2][0] - A[1][0]) / 54.69, (A[2][1] - A[1][1]) / 54.69], HV = [HU[1], -HU[0]];
export const hallUV = (x, z) => [(x - H1[0]) * HU[0] + (z - H1[1]) * HU[1], (x - H1[0]) * HV[0] + (z - H1[1]) * HV[1]];
export const hallXZ = (u, v) => [H1[0] + u * HU[0] + v * HV[0], H1[1] + u * HU[1] + v * HV[1]];
export const hallRidge = (u) => HALL_TOP[0] + (HALL_TOP[1] - HALL_TOP[0]) * Math.max(0, Math.min(1, u / 54.69));
export const hallTop = (x, z) => {
  const [u, v] = hallUV(x, z);
  return Math.min(HALL_EAVE + HALL_PITCH * Math.max(0, v), hallRidge(u));
};

/**
 * The wedge and the cube. The cube's flat top (EAST_TOP) covers the east end, north-east of the line A9-A13;
 * south-west of that line the roof is one plane falling toward the tower (EAST_FALL a metre), down to EAST_LOW,
 * so that the south face A8-A9 is a great dark triangle (panorama 59: its top runs down from +34° at the
 * south-east corner, about 28 m away, to +11° near A8, about 60 m away: 25 to 9 m). Panorama 85 sees the
 * cube's top at the north and the east end (+7.8° about 215 m away, +9.4° at A9 about 190 m away); panorama 45
 * (about 28 m from the cube's east face) +37°, 23 to 25 m; panorama 58 (about 56 m from A12) +21°, 23 m;
 * panorama 63 a little higher. 27 m is between.
 */
export const EAST_LOW = 8.0, EAST_TOP = 27.0, EAST_FALL = 0.66;
const E9 = A[9], EL = [A[13][0] - A[9][0], A[13][1] - A[9][1]], ELL = Math.hypot(...EL);
/** Metres south-west of the line A9-A13 (negative north-east of it). */
export const eastOff = (x, z) => (x - E9[0]) * (EL[1] / ELL) - (z - E9[1]) * (EL[0] / ELL);
export const eastTop = (x, z) => Math.max(EAST_LOW, Math.min(EAST_TOP, EAST_TOP - EAST_FALL * eastOff(x, z)));
/** The cube's east face (A10-A11, panorama 45): a frame of dark stone round a glass wall set 3 m back, its
 * south pier 3 m wide, its north pier 1.5 m, its glass up to 21 m under a deep head. */
export const CUBE = { pierS: 3.0, pierN: 1.5, glassTop: 21.0, back: 3.0 };
/** The recessed glazed ground storey under the wedge's south face (panorama 59: +3° to +8°, about 4.5 m). */
export const EAST_BASE = { top: 4.5, back: 1.5 };

/** The block behind, on the north: none of it is seen near; panorama 58 sees a low dark block there, about
 * 9 m. 10 m, a storey under the hall's top. */
export const BACK_TOP = 10.0;

/** Every dark grey stone wall's skin: metres the windows are set back. */
export const REVEAL = 0.3;
