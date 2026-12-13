// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2524612), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [324.5, -549.8];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 昆山楼(地理与海洋科学学院) (RELATION-2524612); OpenStreetMap tags it building:levels 5 (the map's block, 18 m, is
  // that times a rule of thumb, not measured)
  "RELATION-2524612": { outer: [[-32.2, -28.7], [-25.3, 11.9], [-65.4, 18.7], [-60.2, 49.1], [-40.0, 45.7], [-42.4, 32.1], [52.5, 16.0], [42.7, -41.4]], holes: [[[-13.6, -13.7], [-9.8, 8.4], [31.4, 1.4], [27.5, -20.7]]], mapHeight: 18 },
};

/** The outer ring, anticlockwise on the map, and the court's ring turned the other way, so that for every wall
 * frameOf's n points out of the building (into the street or into the court). */
const R = RINGS["RELATION-2524612"];
export const OUTER = orient(R.outer);
export const COURT = [...orient(R.holes[0])].reverse();

/** A wall from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const wallOf = (p, q) => ({ p, q, ...frameOf(p, q) });
export const wallsOfRing = (ring) => ring.map((p, k) => wallOf(p, ring[(k + 1) % ring.length]));

/** The west front of the main block, from the north-west corner A0 to A1, where the south-west wing begins: the
 * face that carries the school's name, 地理与海洋科学学院, along its parapet and the building's, 昆山楼, upright
 * by its north end (panorama 63), and the glazed ground storey with the entrance (panorama 31). */
export const WEST = wallOf([-32.2, -28.7], [-25.3, 11.9]);

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (-30.5, -4.2), the foot of the entrance steps on the
 * west front: the map's ground under the outline is 5.0 m below to 1.8 m above the door's (lowest at the wing's
 * south-east corner A4, highest at the north-west corner A0), so FOOT is at most -6.0. */
export const FOOT = -6.0;
/** The ground floor stands three steps over the forecourt (panorama 31: the glazed ground storey's foot a little
 * over the path before it). Estimated. */
export const FLOOR = 0.45;
/** Five storeys: OpenStreetMap's building:levels; panorama 63 sees only the two top rows over the trees. A storey
 * of 4.2 m, a teaching and laboratory block's, as on the Zhu Gongshan Building beside it: panorama 63 reads the
 * rows 250 px apart and the bays 180 px apart in its closest cut of the west front's north end, seen at a slant
 * of some 45 to 55 degrees: a bay about as wide as a storey is tall (3.6 to 4.4 m, by where it really stood). */
export const STOREY = 4.2;
export const FLOORS = [0, 1, 2, 3, 4].map((k) => FLOOR + k * STOREY);
/** The roof's slab and the parapet's top. Panorama 63 reads the top of the north-west corner at +13.0 degrees and of
 * the west front's south end at +10.4: with its recorded place (130 m and 162 m away) that gives 30 m and more over
 * its ground, 6 to 7 storeys; with its place fitted to the front's two ends, some 107 m from the corner, 25 m.
 * The recorded places are known to be off by 10 to 25 m, so the storey count and a storey of 4.2 m are trusted.
 * From the top row's heads to the top is about 0.72 of a storey (panorama 63's closest cut: 180 px against 250 px
 * a storey), so the top is 3.0 m over the top row's heads; the roof's slab some 2.2 m under it. */
export const ROOF = FLOOR + 5 * STOREY + 0.55; // 22.0
export const TOP = 24.2;

/** The walls (panorama 63): a smooth dark grey wall, WALL_BACK deep, with one deep opening a bay, the glass CORE
 * behind the wall's face. The openings are tall: about three quarters of a storey, the band of wall between two
 * rows about a metre (panorama 63's closest cut: 190 px and 60 px), so from a floor + SILL to the floor + HEAD;
 * and about 0.7 of a bay wide (130 px of 180). In each, dark glass over a grey panel across its lower PANEL part.
 * Bays of about BAY, M plain at each end of a wall. */
export const BAY = 4.0, M = 1.2, SILL = 0.75, HEAD = 3.95, OPEN_PART = 0.7, PANEL = 0.3;
/** Depths behind the outline: the wall's back, the glass (panorama 63: deep reveals, their sides lit). */
export const WALL_BACK = -0.7, CORE = 0.55;

/** The bay grid of a wall: n bays between the ends' margins (none on a wall shorter than 6 m), and the start of
 * each bay. */
export function bays(w) {
  if (w.l < 6) return { n: 0, bay: 0, at: () => M };
  const n = Math.max(1, Math.round((w.l - 2 * M) / BAY)), bay = (w.l - 2 * M) / n;
  return { n, bay, at: (j) => M + j * bay };
}

/** The west front's ground storey (panorama 31, through trees): pale grey stone piers, one a bay, with tall dark
 * glazed openings between them, up to BASE, where the dark grey wall begins. Its first bay at the north end is
 * plain, as are the rows over it (panorama 63: about 6 m of plain wall by the corner, where 昆山楼 is written
 * upright). The entrance is the two bays ENTRY.bay0 and ENTRY.bay0 + 1 (panorama 31 sees a wider glazed opening
 * about two thirds of the way down the front; it is placed a little north of where it was seen, within the
 * panorama's error, so that the map's ground does not bury the north-west corner: config, door). */
export const BASE = FLOORS[1] - 0.05;
export const GROUND_OPEN = 3.4, PIER = 1.0;
export const ENTRY = { bay0: 5, open: 3.6 };
/** The steps: three of STEP high and TREAD deep from the landing, which runs LAND out from the wall. */
export const STEP = 0.15, TREAD = 0.35, LAND = 1.4;
