// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// height here is that. "Pano n" is a Street View photo sphere of the reference pack.
import { wallsOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187964910), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [167.6, -756.1];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 逸夫楼 (WAY-187964910); the map's block is 18 m high (osm-levels, not measured)
  "WAY-187964910": { outer: [[14.3, 43.2], [27.7, 41.0], [16.8, -25.0], [-47.0, -14.5], [-44.8, -1.3], [5.6, -9.6]], holes: [], mapHeight: 18 },
};
/** The outline: an L of two wings 13.5 m deep, one along the north (east to west), one along the east. */
export const PLAN = RINGS["WAY-187964910"].outer;
/** Its six walls in order: 0 the south end of the east wing, 1 the east face (the main front), 2 the north face,
 * 3 the west end of the north wing, 4 the north wing's south face (on the court), 5 the east wing's west face
 * (on the court). Each { p, q, t, n, l }; a place on a wall is s metres from p. */
export const WALLS = wallsOf(PLAN);
export const SOUTH_END = 0, EAST = 1, NORTH = 2, WEST_END = 3, COURT_S = 4, COURT_W = 5;

// ---- the scale of the photographs -------------------------------------------------------------------------
// The panoramas' recorded places are a phone's, some metres out, so no distance is taken from them. The scale
// is the outline's: the north face is 64.7 m long and has 15 windows in its top row (pano 11, and pano 24 from
// the other end), so a bay is 4.3 m. Before the east face (pano 57) a bay is 0.25 of the distance to the wall
// and a storey 0.217 of it: the panorama stands 17.2 m from the wall, and a storey is 3.7 m.

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. `pack.py ground`
 * at the door (24.6, 20.2): the ground under the outline is 0.1 m below to 1.0 m above the door's; FOOT at most -1. */
export const FOOT = -1;
/** The ground floor, at the top of the five steps of the entrance (pano 57: 2.4° below the eye at 20 m). */
export const GROUND_FLOOR = 0.75;
/** A storey: 3.75 m (pano 57: the heads of the three rows of windows of the body at 29.2°, 37.3° and 44.8° from
 * 17.2 m). Five storeys: two in the base (the entrance's recess is two storeys high, pano 57; two rows of windows
 * in the brick at the north-west corner, pano 11) and three rows of windows in the brick above. */
export const STOREY = 3.75;
/** The floors: ground, first, and the three of the brick body. */
export const FLOORS = [0, 1, 2, 3, 4].map((k) => GROUND_FLOOR + k * STOREY);
/** The roof behind the parapet (not seen: a floor above the top floor). */
export const ROOF = GROUND_FLOOR + 5 * STOREY;
/** The parapet's top: 20.3 m (pano 57: 47.1° from 17.2 m, 20.1 m; pano 11 to the north-west corner, 37.4° from
 * its recorded 23 m: 19.2 m; pano 24 to the north-east corner, 27.5° from its recorded 38 m: 21.2 m). ±2 m. */
export const TOP = ROOF + 0.75;
/** The underside of the brick body where it comes down over the base: 7.4 m (pano 57: 18.5° from 17.2 m). */
export const SOFFIT = 7.4;
/** The ceiling of the base's recesses, behind that edge: 7.65 m (pano 57: 16.7° from 20.1 m). */
export const CEILING = 7.65;

// ---- the brick body's walls (storeys three to five), read from pano 57 before the east face --------------
/** A bay along a wall: 4.3 m (15 on the north face). Each wall has the whole number of bays nearest to that. */
export const BAY = 4.3;
/** A window of the body: the wide light's width, its foot above the floor and its height (pano 57: sills at
 * 22.6° and heads at 29.2° in the lowest row); beside it a narrow light, a slit in the brick. */
export const WIN = { w: 2.6, sill: 0.55, h: 2.45, slit: 0.38 };
/** Every other row of windows stands this far back along the wall: a third of a bay (pano 57). */
export const SHIFT = 1.45;
/** The wall's plane stands this far inside the outline; the piers and panels that stand proud are at the outline. */
export const RELIEF = 0.3;
/** The wall's thickness, and how far inside the outline the glass's face is. */
export const THICK = 0.4, GLASS_IN = 0.5;
/** Nothing is drawn nearer a wall's end than this. */
export const MARGIN = 0.6;

// ---- the base (ground and first storeys) ------------------------------------------------------------------
/** How deep the recesses of the base are under the body: 3 m (pano 57: the canopy's back edge is 20.1 m away,
 * the body's face 17.2 m). */
export const RECESS = 3.0;
/** The base's brick faces (dark and red) stand this far inside the outline. */
export const FACE = 0.1;
/** The red podium that stands in the recess, one storey and its parapet: its top is 5.4 m (pano 57: 11.8° at
 * 18.2 m), above the band at the first floor. */
export const PODIUM_TOP = 5.4;
/** The band between the two tiers of fins, at the first floor: 3.85 to 4.6 m (pano 57: 6.2° and 8.2° at 20.8 m). */
export const BAND = [3.85, 4.6];
/** The entrance on the east face. `s`: its middle, metres from the face's south end (pano 57 stands before it:
 * the body's south corner is 50.5° to the left there, and the middle is under the fifth window of the top row).
 * `half`: half the width of the recess (its ends are 18° either side of the middle from pano 57). `doors`: half
 * the width of the glass and doors under the fins. `steps`: half the width of the steps. */
export const ENTRANCE = { s: 21, half: 5.6, doors: 3.1, steps: 5 };
/** What the base is, along each wall, from s0 to s1 (null: to the wall's end): "flush" brick with windows,
 * "recess" two storeys of glass behind fins, "podium" the red podium with a recess of one storey over it. The
 * north face's stretches are read from pano 11 against the windows of the top row (brick under the first window
 * from the west, fins to a little past the fifth, the podium from there to the east end) and pano 24 (the
 * podium round the north-east corner); the court's faces and the south end, which no panorama shows below the
 * trees, are drawn flush. */
export const BASE = {
  [SOUTH_END]: [["flush", 0, null]],
  [EAST]: [["flush", 0, ENTRANCE.s - ENTRANCE.half], ["recess", ENTRANCE.s - ENTRANCE.half, ENTRANCE.s + ENTRANCE.half], ["podium", ENTRANCE.s + ENTRANCE.half, null]],
  [NORTH]: [["podium", 0, 42], ["recess", 42, 60.5], ["flush", 60.5, null]],
  [WEST_END]: [["flush", 0, null]],
  [COURT_S]: [["flush", 0, null]],
  [COURT_W]: [["flush", 0, null]],
};
/** The fins before the glass of the recesses: spacing, width along the wall, depth (pano 57: ten in 3.6 m). */
export const FIN = { step: 0.4, width: 0.11, depth: 0.3 };

/** The bays of a wall of length l: how many, and how long each is, between the margins. */
export function baysOf(l) {
  const n = Math.max(1, Math.round((l - 2 * MARGIN) / BAY));
  return { n, bay: (l - 2 * MARGIN) / n };
}

/** The bays of row r on a wall of length l. Rows 0 to 2 are the body's, row -1 the first storey's, row -2 the
 * ground's, row 3 stands above the top windows. Each bay is a window [w0, w1] (`window`: whether it is wholly on
 * the wall), a slit beside it, and what stands proud: the pier between this row's windows (`stem`) and the panel
 * at its foot (`foot`), which lies over the window of the row below. Odd rows stand SHIFT back along the wall,
 * and have the pier before the slit; even rows the slit before the pier (pano 57). */
export function rowOf(l, r) {
  const { n, bay } = baysOf(l), odd = (((r % 2) + 2) % 2) === 1;
  const off = MARGIN + 0.1 - (odd ? SHIFT : 0), out = [];
  for (let k = -1; k <= n; k++) {
    const w0 = off + k * bay, w1 = w0 + WIN.w, g1 = w0 + bay;
    out.push({
      w0, w1,
      window: w0 > MARGIN - 0.01 && w1 < l - MARGIN + 0.01,
      slit: odd ? [w1 + 1.04, w1 + 1.04 + WIN.slit] : [w1 + 0.26, w1 + 0.26 + WIN.slit],
      stem: odd ? [w1 + 0.1, w1 + 1.0] : [w1 + 0.7, g1 - 0.03],
      foot: odd ? [w1 - 0.1, w1 + 1.6] : [w1 + 0.65, g1 + 0.6],
    });
  }
  return out;
}

/** [a, b] kept inside [lo, hi], or null when under `least` of it is left. */
export function clip([a, b], lo, hi, least = 0.4) {
  const c = [Math.max(a, lo), Math.min(b, hi)];
  return c[1] - c[0] >= least ? c : null;
}
