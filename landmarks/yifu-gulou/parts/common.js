// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. No photo sphere stands within 250 m. The references are Commons
// photographs by Ralfno7 (2014): 201 and 202 the tower's south and east faces from the south-east; 206 the east and
// north faces from below; 208, 209 and 210 the tower from the sports field to the east at dusk (210 the east end
// square on); 204 and 205 the entrance block's east front with the tower's north face on the left and the hall on the
// right; 203 a blank wall of the hall with the university's shield (not drawn).
//
// Which outline is which (docs/CONTRACT.md): B (Ⅱ区) is the tower. Its east end steps: 16.1 m standing forward (the
// name wall) and 8.0 m set back 7.6 m, and 210, taken from the sports field east of it, shows the end so: a broad
// blank wall with the name and, on its left (south), a narrower part set back with a column of single windows, the
// two in 210 281 px and 125 px wide (2.2 to 1; the outline 2.0 to 1). C (Ⅲ区) holds the entrance block and the hall:
// a camera at about (44, -46) looking west puts C's east face (x 16.8, 21.2 m long) where 205 shows the entrance block
// (image x 190 to 800 of 1000), B's north face on the left, and C's north block, which juts 9 m further east, on the
// right, where 205 shows the hall's blank faceted walls. A (Ⅰ区) is the low block at the tower's south-west foot
// (201, 202: a low blank white block in front of the south face's west part).
import { Boxes, frameOf, inset, orient, prism } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187702742), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-17070, -6832.4];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 逸夫馆Ⅰ区 (WAY-187702742); the map's block is 6.5 m high (estimated, not measured)
  "WAY-187702742": { outer: [[18.7, -11.1], [4.5, -11.1], [4.6, -6.0], [-23.1, -5.8], [-23.0, 5.7], [-14.7, 5.6], [-14.7, 8.6], [18.8, 8.4]], holes: [], mapHeight: 6.5 },
  // B: 逸夫馆Ⅱ区 (WAY-88779110); the map's block is 10 m high (estimated, not measured)
  "WAY-88779110": { outer: [[16.8, -35.3], [4.4, -35.2], [4.5, -11.1], [44.3, -11.3], [44.2, -19.3], [51.9, -19.4], [51.8, -35.5]], holes: [], mapHeight: 10 },
  // C: 逸夫馆Ⅲ区 (WAY-187702745); the map's block is 10 m high (estimated, not measured)
  "WAY-187702745": { outer: [[16.7, -56.5], [25.7, -56.5], [25.6, -74.5], [-5.3, -74.3], [-5.2, -64.6], [-19.7, -64.5], [-19.6, -52.7], [-2.2, -52.8], [-2.1, -38.7], [-21.5, -38.5], [-21.4, -27.4], [4.4, -27.6], [4.4, -35.2], [16.8, -35.3]], holes: [], mapHeight: 10 },
};
export const A = RINGS["WAY-187702742"].outer, B = RINGS["WAY-88779110"].outer, C = RINGS["WAY-187702745"].outer;

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse and falls 8 m across
 * the unit. `pack.py ground` at the door (51.83, -30.0, the foot of the tower's east face), 23.6 m above sea level:
 * the lowest ground under the outlines is 6.2 m below it (C's west wing), the highest 2.1 m above (A's south-east
 * corner); FOOT as it prints. */
export const FOOT = -7.0;

/**
 * The tower's floors. Storeys are counted on the south face's bays and the east end's window columns (201, 202): an
 * open ground storey and ten more with a row of windows each, eleven in all, to the main roof; over the east end a
 * blank storey and an open frame. A teaching building's storeys (the plaque, 207, names it 教学馆, the teaching
 * hall, 1987): 3.6 m, the ground storey 4.5 m. 210 checks them: the east end's window column there puts the rows
 * 3.4 m apart if the name wall is 16.1 m wide as the outline has it, a little more since that wall is seen at a slant.
 * FL[k] is the floor of storey k + 1; FL[11] the main roof.
 */
export const FL = [0];
for (let k = 1; k <= 11; k++) FL.push(4.5 + (k - 1) * 3.6);
export const ROOF = FL[11];
/** The main parapet: 210, the top of the set-back part of the east end stands a storey over the middle of the top
 * row of windows, so the parapet is tall, 1.5 m. */
export const PARAPET = ROOF + 1.5;
/** The name block's top: 210, 1.75 storeys over the main parapet (6.3 m); its open frame's openings from 1.2 to 0.68
 * storeys under its top (4.3 to 2.4 m); the deck inside them a little lower (assumed: through the openings 201 and
 * 210 show only rails and sky). */
export const TOPN = PARAPET + 6.3, OPEN = [TOPN - 4.3, TOPN - 2.4], DECK = TOPN - 4.8;

/** The tower's bays (201, 202, 205, 208): broad piers PIER wide from the foot to the parapet, between them a band
 * at each floor standing out like a balcony's front, PIER_D behind the piers' faces; the window wall further back. */
export const PIER = 0.6, BACK = -1.3, WALL = -1.0, BAND = -0.1, BAND_Y = [-0.2, 1.0], HEAD = 0.55;
/** The glass, and its frames' face, behind the tower's window walls. */
export const GLASS_D = -1.1;

/** The name block, the north-east part of the tower that rises over the main roof (208, 210: the east face's whole
 * width; along the north face about as far, 16.0 m; its west side is not seen). In the building's corners: */
export const NB = { x0: 35.9, x1: 51.9, z0: -35.5, z1: -19.4 };

/** C, the low part: the entrance block, the link west of it and the two west wings, all 10 m high (205: the
 * entrance block's top 9.4 m over its porch floor, the porch 0.6 m over the forecourt). */
export const LOW_TOP = 10.0, LOW_ROOF = 9.5;
/** The hall: its walls' top at its south-east corner 9.0 m (205, by scale at the camera's place; 8.5 to 10 m), rising
 * to the west (204, 205: its top climbs away from the entrance block); 13.5 m at its west wall is assumed. */
export const HALL_TOP = (x) => 9.0 + ((25.7 - x) / 31.0) * 4.5;
/** A: one storey and a high parapet, 6.0 m (202: a low blank block, its top about a sixth of the tower's height). */
export const A_TOP = 6.0, A_ROOF = 5.5;

// ---- helpers ---------------------------------------------------------------------------------------------------
export { Boxes, frameOf, inset, orient, prism };

/** The wall from p to q with its p: boxes go on it with x.add(material, w.p, w, s0, s1, d0, d1, y0, y1). */
export const wall = (p, q) => ({ p, ...frameOf(p, q) });

/**
 * A wall from s0 to s1 along w, d0 to d1 out of it, y0 to y1, with openings cut in it: holes [[s0, s1, y0, y1], ...].
 * The wall is cut into upright strips at the holes' edges and each strip into boxes between the holes in it.
 */
export function punched(x, w, { s0 = 0, s1 = w.l, d0, d1 = 0, y0, y1, holes = [], mat = "paint" }) {
  const cuts = [...new Set([s0, s1, ...holes.flatMap((h) => [h[0], h[1]])])].filter((s) => s >= s0 && s <= s1).sort((a, b) => a - b);
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1];
    if (b - a < 1e-3) continue;
    const m = (a + b) / 2;
    const hs = holes.filter((h) => h[0] < m && h[1] > m).sort((p, q) => p[2] - q[2]);
    let y = y0;
    for (const h of hs) {
      if (h[2] > y) x.add(mat, w.p, w, a, b, d0, d1, y, h[2]);
      y = Math.max(y, h[3]);
    }
    if (y1 > y) x.add(mat, w.p, w, a, b, d0, d1, y, y1);
  }
}

/**
 * The glass in an opening [s0, s1, y0, y1], its face at d, and dark frames: `lights` lights side by side and a bar
 * across at `transom` of its height (201, 202, 205: dark frames, the lights tall, a fanlight over them).
 */
export function glazing(x, w, [s0, s1, y0, y1], d, { lights = 2, transom = 0.72 } = {}) {
  x.add("glass", w.p, w, s0 - 0.04, s1 + 0.04, d - 0.1, d, y0 - 0.04, y1 + 0.04);
  const f0 = d - 0.04, f1 = d + 0.06;
  for (let i = 1; i < lights; i++) {
    const s = s0 + ((s1 - s0) * i) / lights;
    x.add("screenBlack", w.p, w, s - 0.04, s + 0.04, f0, f1, y0 + 0.01, y1 - 0.01);
  }
  if (transom) {
    const t = y0 + transom * (y1 - y0);
    x.add("screenBlack", w.p, w, s0 + 0.01, s1 - 0.01, f0, f1, t - 0.04, t + 0.04);
  }
}
