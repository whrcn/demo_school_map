// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2531861), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [80.4, -582.5];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 公共教学楼二区 (RELATION-2531861); the map's block is 18 m high (osm-levels, not measured)
  "RELATION-2531861": { outer: [[-42.3, -24.1], [-32.8, 35.7], [42.3, 24.1], [32.6, -35.9]], holes: [[[-21.6, 17.9], [26.9, 10.2], [23.1, -13.8], [-25.4, -6.2]]], mapHeight: 18 },
  // B: 公共教学楼二区 (WAY-1518270556); the map's block is 3.6 m high (osm-levels, not measured)
  "WAY-1518270556": { outer: [[-21.6, 17.9], [7.9, 13.3], [6.3, 4.3], [13.3, 3.1], [14.9, 12.1], [26.9, 10.2], [23.1, -13.8], [10.7, -11.9], [12.1, -1.8], [-23.8, 4.0]], holes: [], mapHeight: 3.6 },
};

/** A: the ring of four wings round the court. B: the one-storey block in the court, whose roof is the deck. */
export const RING = RINGS["RELATION-2531861"], LOW = RINGS["WAY-1518270556"];
/** The ring's corners, and the court's. */
export const [NW, SW, SE, NE] = RING.outer;
export const [CSW, CSE, CNE, CNW] = RING.holes[0];
export const HOLE = RING.holes[0];

const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
/** The eight walls, each from p to q with its frame: along it (t), out of the building (n) and its length (l).
 * The four court walls go the other way round the court, so that n points into the court. */
export const WALL = {
  west: wall(NW, SW), south: wall(SW, SE), east: wall(SE, NE), north: wall(NE, NW),
  courtS: wall(CSE, CSW), courtW: wall(CSW, CNW), courtN: wall(CNW, CNE), courtE: wall(CNE, CSE),
};
/** How deep each wing is, from its outer wall to the court (the outline's own, to 0.1 m). */
export const DEPTH = { south: 15.9, west: 13.9, east: 13.0, north: 20.4 };

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. `pack.py ground`
 * at the door (in the open ground storey of the south face, x 6.9, z 30.6): the ground under the outline is 1.7 m
 * below the door's at the lowest (the south-west corner) and 1.5 m above it at the highest (in the court), so FOOT
 * is at most -2.5. The foot of the stair to the deck, farther west, would have left the court 3.1 m under ground. */
export const FOOT = -2.5;
/** The deck: the floor of the second storey, the roof of the low block in the court and the level of the bridge
 * from Teaching Building 1. Half of the 8.4 m under the brick box, which holds two pale storeys. */
export const DECK = 4.2;
/** The foot of the dark brick box: 8.4 m above the south ground (panorama 2, 45 m from the south-west corner,
 * elevation +8.6 degrees). */
export const BOX = 8.4;
/** The third floor, and the three brick storeys' height. Panorama 2 again, 44.8 m from the first bay: the three
 * rows of recesses have their feet at 9.2, 12.7 and 16.2 m and are 2.9 to 3.1 m tall. */
export const FLOOR = 9.2, STOREY = 3.55, LEVELS = 3;
/** The roof's level behind the parapets, and the parapets' top: 20.8 m in panorama 2 (elevation +23.1 degrees). */
export const EAVES = FLOOR + LEVELS * STOREY;
export const TOP = 20.9;

// ---- the openings (metres along a wall from its first corner; all estimated) ------------------------------
/** The south face, from its west corner (panorama 2): the corner stands open on piers two storeys tall as far
 * as `open`; then a pale wall; then the tall recess, two brick storeys high, cut in the box over the stair up to
 * the deck; east of it the ground storey is open behind piers as far as `pilotis`; the bridge from Teaching
 * Building 1 goes through at the deck (panorama 4). */
export const SOUTH = { open: 9.0, wall: [9.2, 13.6], recess: [14.3, 19.7], recessDepth: 6, pilotis: 56.2, bridge: [56.5, 62.5] };
/** The east face, from its south corner (panorama 35): the slot through the wing, one bay wide, from the deck
 * to the head of the first brick storey, and the windowless stretch at the north end that carries the name. */
export const EAST = { slot: [30.7, 34.1], blank: [47, 61] };
/** The north face, from its east corner: the way through at the deck, on the bridge's line. It is only glimpsed,
 * through the south passage (panorama 4). */
export const NORTH = { pass: [13.5, 19.5] };

/** The galleries on the court (the south, east and west wings): from the court's line to the corridor's back wall. */
export const GALLERY = 2.45;
/** Along the court's walls: the notch in the low block by the south wing (an open well), how far the low block
 * runs along the west wing (north of it is the open well), and where it meets the north wing. From the outline. */
export const COURT = { notch: [12.15, 19.25], bar: 14.07, arm: 36.5 };

/** The stretch a to b less the stretches in `holes`: what is left, in order. */
export function cut(a, b, holes) {
  let out = [[a, b]];
  for (const [h0, h1] of holes) {
    out = out.flatMap(([x0, x1]) => (h1 <= x0 || h0 >= x1 ? [[x0, x1]] : [[x0, Math.min(x1, h0)], [Math.max(x0, h1), x1]].filter(([p, q]) => q - p > 1e-6)));
  }
  return out;
}
