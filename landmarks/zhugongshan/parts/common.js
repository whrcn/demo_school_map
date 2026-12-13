// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2524611), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [317.7, -632.4];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 朱共山楼（地球科学与工程学院） (RELATION-2524611); the map's block is 10 m high (estimated, not measured)
  "RELATION-2524611": { outer: [[-42.2, 36.7], [30.4, 25.3], [29.8, 21.7], [35.6, 20.7], [36.0, 23.5], [51.8, 21.0], [42.6, -36.4], [-51.5, -21.6]], holes: [[[-28.8, 17.2], [27.9, 8.1], [28.6, 12.2], [33.4, 11.4], [28.8, -16.7], [-32.7, -6.8]]], mapHeight: 10 },
};

/** The outer ring, anticlockwise on the map, and the court's ring turned the other way, so that for every wall
 * frameOf's n points out of the building (into the street or into the court). */
const R = RINGS["RELATION-2524611"];
export const OUTER = orient(R.outer);
export const COURT = [...orient(R.holes[0])].reverse();

/** A wall from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const wallOf = (p, q) => ({ p, q, ...frameOf(p, q) });
export const wallsOfRing = (ring) => ring.map((p, k) => wallOf(p, ring[(k + 1) % ring.length]));

/** The west front, the main front (from the north-west corner A7 to the south-west corner A0): the entrance, and
 * the school's name along its parapet (panoramas 71 and 24). */
export const WEST = wallOf([-51.5, -21.6], [-42.2, 36.7]);

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (-52.5, 5.5), the foot of the entrance steps before the portal: the map's
 * ground under the outline is 0.0 m to 2.0 m above the door's (highest at the court's north-east corner), so FOOT
 * is at most -1.0. */
export const FOOT = -1.2;
/** The ground floor stands about nine steps over the forecourt (panorama 71: the steps rise about 1.5 degrees from
 * their foot to the door, some 47 m away, so about 1.3 m). */
export const FLOOR = 1.35;
/** Five storeys (panorama 71: the entrance's portal two storeys tall and three rows of windows over it; five rows on
 * the north part of the west front; panorama 24: five rows on the south face). A storey of 4.2 m, the upper end of
 * a teaching and laboratory block's: panorama 71 reads the rows of the third, fourth and fifth storeys at about
 * 10.3 to 13.4 m, 14.8 to 17.3 m and 18.8 to 21.2 m over the door (52 m from the front), which a storey of 4.2 m
 * on a floor of 1.35 m matches to some 0.3 m. */
export const STOREY = 4.2;
export const FLOORS = [0, 1, 2, 3, 4].map((k) => FLOOR + k * STOREY);
/** The roof's slab and the parapet's top: a tall plain band over the top row, which carries the school's name on
 * the west front. Panorama 71 reads the top at +24.5 degrees, 52 m from the front by its recorded place (24.1 m
 * over the door), but its place fitted to the front's ends and the name's middle (docs/ART_BIBLE.md) is some 58 m
 * away, which would give 27 m; panorama 24 at +18.8 degrees 74 m from the south-west corner (about 25.5 m over
 * the door's ground; fitted, some 68 m, 24 m). With the plan's distances the storeys would read 4.6 m or more, too
 * tall for a laboratory block: the storey count and a storey of 4.2 m are trusted, and the top is set at 24.6 m,
 * a parapet band 2.25 m over the fifth storey's ceiling (panorama 71: about 3 m from the top row's heads to the
 * top). */
export const ROOF = FLOOR + 5 * STOREY; // 22.35
export const TOP = 24.6;

/** The walls (panorama 71's close views, panorama 24's of the south face): a plain warm grey-brown wall, WALL_BACK
 * deep, with one opening a bay, set back to the glass (CORE behind the wall's face). Each opening holds a pair of
 * windows with a dull red strip between them, and a dark grey grille across its foot. The openings run from a
 * floor + SILL to the floor + HEAD (panorama 71: the third storey's grille's foot at about 10.3 m, the windows'
 * heads at about 13.4 m). Bays of about BAY (panorama 71: the openings' centres about 3.8 m apart), M plain at
 * each end of a wall. */
export const BAY = 3.9, M = 1.2, SILL = 0.45, HEAD = 3.6;
/** The opening's width (panorama 71: about 3.0 m: two panes of 1.2 to 1.3 m and a red strip of about 0.45 m), and
 * that of the narrow windows of the west front's north part (one pane and the red strip beside it). */
export const OPEN = 3.0, NARROW = 1.4, STRIP = 0.42;
/** The grille's height under the windows (panorama 71: about 0.9 m). */
export const GRILLE = 0.9;
/** Depths behind the outline: the wall's back, the glass. */
export const WALL_BACK = -0.75, CORE = 0.6;

/** The bay grid of a wall: n bays between the ends' margins (none on a wall shorter than 6 m), and the start of
 * each bay. */
export function bays(w) {
  if (w.l < 6) return { n: 0, bay: 0, at: () => M };
  const n = Math.max(1, Math.round((w.l - 2 * M) / BAY)), bay = (w.l - 2 * M) / n;
  return { n, bay, at: (j) => M + j * bay };
}

/** The entrance on the west front (panorama 71's close views), by the west front's bays: from the start of bay
 * ENTRY.bay0 to the end of bay ENTRY.bay1 - 1 the two lowest storeys are the entrance. To the north, a recess two
 * storeys tall behind a screen of dark upright bars, between pale stone piers; to the south, a portal of pale grey
 * granite ENTRY.portal wide (panorama 71: about 9.5 m), standing ENTRY.out proud of the wall, its top at
 * ENTRY.top (about 9.1 m over the door), with a thin dark slab over it; in the portal the glass doors and a timber
 * panel over them. A landing and steps across the whole width. The north part of the front, bays 0 to NORTH - 1,
 * has the narrow windows (panorama 71: one pane and a red strip a bay). Placed by panorama 71 (the recess from about
 * 13 m and the portal to about 32 m from the north-west corner, with its place and heading fitted) and panorama
 * 24 (the school's name over the portal, its middle about 26 m from the north-west corner). */
export const ENTRY = { bay0: 3, bay1: 8, portal: 9.6, out: 1.6, top: 9.25, soffit: 6.2 };
export const NORTH = 5;
/** The steps: nine of STEP high and TREAD deep from the landing, which runs LAND out from the wall. */
export const STEP = 0.15, TREAD = 0.35, LAND = 2.4;
