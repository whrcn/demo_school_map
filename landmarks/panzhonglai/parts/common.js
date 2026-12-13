// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2531870), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [344, -734.8];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 潘忠来楼（电子科学与工程学院） (RELATION-2531870); the map's block is 18 m high (osm-levels, not measured)
  "RELATION-2531870": { outer: [[26.0, 32.0], [64.1, 26.1], [52.6, -44.9], [-5.7, -35.4], [-4.7, -29.2], [-13.7, -27.7], [-14.8, -34.4], [-63.9, -26.4], [-52.4, 44.8], [20.3, 33.2], [19.5, 27.5], [25.2, 26.6]], holes: [[[18.0, 20.0], [24.7, 18.9], [20.2, -9.8], [47.7, -14.1], [46.3, -22.8], [12.1, -17.5]], [[-44.4, -8.1], [-40.1, 16.6], [-46.4, 17.6], [-45.5, 22.6], [10.0, 13.2], [9.3, 9.5], [1.9, 10.7], [-2.6, -15.3]]], mapHeight: 18 },
};

/** The outer ring, anticlockwise on the map, and the two courts' rings turned the other way, so that for every
 * wall of the building frameOf's n points out of the building (into the street or into the court). */
const R = RINGS["RELATION-2531870"];
export const OUTER = orient(R.outer);
export const COURTS = R.holes.map((h) => [...orient(h)].reverse());

/** A wall from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const wallOf = (p, q) => ({ p, q, ...frameOf(p, q) });
export const wallsOfRing = (ring) => ring.map((p, k) => wallOf(p, ring[(k + 1) % ring.length]));
/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (w, s, d) => [w.p[0] + w.t[0] * s + w.n[0] * d, w.p[1] + w.t[1] * s + w.n[1] * d];

/** The west front, the main front on the road (from the north-west corner A7 to the south-west corner A8). */
export const WEST = wallOf([-63.9, -26.4], [-52.4, 44.8]);

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (-65.5, 10.4), the foot of the entrance steps: the map's
 * ground under the outline is 1.6 m below the door's at the lowest and 1.3 m above it at the highest, so FOOT is
 * at most -2.5. */
export const FOOT = -2.5;
/** The ground floor stands about six steps over the forecourt (panorama 30: the steps rise to the eye's level at
 * the entrance hall's glass, the camera about 1.6 m up). */
export const FLOOR = 0.9;
/** Five storeys (panoramas 30, 42, 57, 24: five rows of windows on the west front and on the north face). A storey of
 * 3.8 m, the usual for a teaching and laboratory block. The top of the parapet then stands at about 20.8 m:
 * panorama 42 reads it at +21.5 degrees about 46 m from the front's north end (19.8 m), panorama 57 at +13.5
 * degrees about 75 m from the south part of the front (19.5 m), panorama 24 at +15.5 degrees about 69 m from the
 * north-west corner (20.7 m; its ground is 1 m over the door's). */
export const STOREY = 3.8;
export const FLOORS = [0, 1, 2, 3, 4].map((k) => FLOOR + k * STOREY);
/** The roof's slab and the parapet's top (a plain band over the top storey's windows, about 1.4 m tall in
 * panorama 30's close view). */
export const ROOF = FLOOR + 5 * STOREY; // 19.9
export const TOP = 20.8;

/** The walls' grid (panorama 30's close view, panorama 24): a frame of grey brick, piers PW wide between bays of about
 * BAY and a band at each floor, standing in the outline's plane; in each opening, set back, a narrow window, a red
 * panel and a wide window with a white perforated screen across its foot. The openings run from a floor + SILL to
 * the floor + HEAD. On the west front the bays are counted: three from the front's end to the canopy, five over
 * it (panorama 30), so a bay of about 3.7 m. */
export const BAY = 3.7, PW = 0.8, M = 0.9, SILL = 0.45, HEAD = 3.35;
/** The depths behind the outline: the frame's back, the red panels' face, the glass. */
export const FRAME_BACK = -0.85, RED_FACE = -0.4, CORE = 0.75;

/** The main entrance in the middle of the west front (panoramas 30, 42, 24): a canopy over the middle five bays,
 * on two square granite piers at its front corners, CANOPY.out metres proud of the wall, its underside at the
 * second storey's head; under it the entrance hall's glass wall, two storeys tall; steps across its front. Its
 * place: panorama 30 sees the canopy's south pier straight ahead and its north pier 34 degrees to the left, with
 * the heading fitted 9 degrees (the striped paving path runs square to the front); panorama 24 sees its granite
 * piers about 43 to 46 m from the north-west corner. The canopy's fascia carries the school's name (not drawn). */
export const ENTRY = { bay0: 7, bay1: 12, out: 5.0, under: 7.3, top: 9.3, slab: 9.65 };
/** The steps: five of STEP high and TREAD deep from the landing, which runs out under the canopy. */
export const STEP = 0.18, TREAD = 0.42;

/** The bay grid of a wall: n bays between the corners' margins, and the centres of the piers between them. */
export function bays(w) {
  const n = Math.max(1, Math.round((w.l - 2 * M) / BAY)), bay = (w.l - 2 * M) / n;
  return { n, bay, pier: (j) => M + j * bay };
}
