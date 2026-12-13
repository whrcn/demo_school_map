// Physics Building (物理楼), Gulou campus: its outline and its sizes.
// Frame of the map: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nanjing has no LiDAR that anyone can open: the plan is OpenStreetMap's outline, and every height here is
// estimated. The one reference that shows the building is a Wikimedia Commons photograph, numbered in the pack:
//   192  (董辰兴, CC BY-SA 4.0, 2012-02-27 17:53) "南京大学鼓楼校区物理楼": the entrance front, close and low,
//        looking up and to the left along it: a porch of square columns two storeys high under a thick slab,
//        a recessed glazed entrance behind three steps, and over it three storeys of windows in recessed
//        strips between broad piers, up to a flat eave. The front runs a long way to the left of the porch;
//        to its right a tree hides it.
// No Street View panorama stands within 250 m.
// Which side: the east side, A6 to A7. OpenStreetMap's footpath from the east (to x 107.6, z -12.4) ends on
// that wall at x 18.3, z -0.4, past the path that runs along it: the way in. That point is 41.8 m from the
// south corner (A6) and 20.8 m from the north one (A7), so the long run of front to the left of the porch in
// 192 is the south part, as it should be when one faces west. The bright sky over the far end in 192 (taken
// near sunset) agrees with a camera looking west. No other source names the side.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88779167), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16862.2, -7013.2];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf).
 * An L: the north wing A9 to A2 (53.6 m by 13.8 m), the east wing A2 to A7 (62.6 m by 12.9 m), wider at its
 * south end (A3 to A5). A6 to A7 is the east side with the entrance (192). */
export const RINGS = {
  // A: 物理楼 (WAY-88779167); the map's block is 10 m high (estimated, not measured)
  "WAY-88779167": { outer: [[-42.4, -25.0], [-40.7, -11.2], [3.4, -16.6], [8.7, 26.7], [-3.0, 28.1], [-1.0, 44.0], [23.4, 41.1], [15.8, -21.0], [12.2, -20.5], [10.9, -31.5]], holes: [], mapHeight: 10 },
};
export const RING = RINGS["WAY-88779167"].outer;

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. The door's y = 0 is an anchor, not the entrance (config, door): pack.py ground
 * there says the map's ground under the outline's points is 1.9 m below to 2.8 m above it, so FOOT at most
 * -2.5; the map's ground at the real entrance's steps is 2.8 m below it, so FOOT is taken lower still. */
export const FOOT = -3.3;
/** The ground floor and the porch, three steps of 0.15 m over the ground before them (192: three steps). */
export const FLOOR0 = 0.45, RISE = 0.15, TREAD = 0.35;
/** A storey (estimated: a usual laboratory and teaching storey; 192 gives the rows' spacing, not metres). */
export const STOREY = 3.9;
/** Five storeys (192: two behind the porch's columns, three over its slab, counted in every column of
 * windows to the left of the porch). */
export const STOREYS = 5;
/** The floor of storey k. */
export const floor = (k) => FLOOR0 + k * STOREY;
/** The walls' top, under the eave (192: about 0.85 m of wall over the top row's heads). */
export const TOP = floor(STOREYS);
/** The flat eave all round: a slab 0.4 m thick standing 0.75 m out (192: its soffit seen from below along
 * the whole front). */
export const EAVE = [TOP, TOP + 0.4], EAVE_OUT = 0.75;
/** The flat roof inside the eave (no reference shows it). */
export const ROOF = [TOP + 0.25, TOP + 0.47];
/** The windows of each storey, [sill, head] (192: the windows a little over half the storey, their sills a
 * little under a metre over the floor). */
export const ROWS = Array.from({ length: STOREYS }, (_, k) => [floor(k) + 0.95, floor(k) + 3.05]);

// ---- the walls' rhythm (192) -------------------------------------------------------------------------------
/** Broad piers standing the full height, 0.2 m proud of recessed strips that hold a pair of windows each,
 * separated by a narrow mullion strip (192: the pier about 0.4 of the spacing, at the front's own scale).
 * The spacing about 3.8 m (192: by the pier and window widths; a usual bay). */
export const PITCH = 3.8, PIER = 1.4, MULL = 0.3, EDGE = 0.05;
/** Depths out of the outline's line (negative: inside): the piers' face is the line; the recessed strips'
 * face, the walls' back, the glass, the frames, the sill bands. */
export const RECESS = -0.2, BACK = -0.5, G0 = -0.36, G1 = -0.34, F0 = -0.38, F1 = -0.3, SILL_OUT = -0.12;
/** The panes: three lights across a window, a transom 0.6 m under the head (192: steel windows of small
 * panes, pale frames). The wide windows over the entrance six lights across. */
export const LIGHTS = 3, WIDE_LIGHTS = 6, TRANSOM = 0.6;

// ---- the entrance (192), on the east side ------------------------------------------------------------------
/** The east side's index in the ring (A6 to A7), and the entrance's middle along it from A6: where the
 * footpath meets the wall, 41.8 m (11 spacings of 3.8 m, so the piers fall on the south corner too). */
export const EAST = 6, ENT_S = 41.8;
/** The porch (192): four square columns, one spacing, two, and one apart (two are seen with the wide middle
 * opening between them, the third to their left; the fourth, behind the tree, by symmetry), each under a
 * pier; 1.2 m wide and 1.0 m deep (192: the gap between the two left columns about 1.7 times a column's
 front), their fronts 3.0 m before the wall. */
export const COLS = [-2 * PITCH, -PITCH, PITCH, 2 * PITCH], COL_W = 1.2, COL_D = [2.0, 3.0];
/** The thick slab over the porch, at the third floor (192: over the columns' two storeys), standing a little
 * past the end columns; the beams between the columns under it, set back 0.1 m; small blocks under the slab's
 * edge over each column (192). */
/** (192: the slab's edge about 0.7 m thick, the beams about a fifth of the columns' height.) */
export const SLAB = [floor(2) - 0.45, floor(2) + 0.25], SLAB_OUT = 3.3, SLAB_HALF = 2 * PITCH + 1.4;
export const BEAM = [floor(2) - 1.85, floor(2) - 0.44], BEAM_D = [2.1, 2.9];
/** The porch's floor and the steps before it, running 2 m past the slab each way (192: the steps run on to
 * the left beyond the porch). */
export const PLAT_OUT = 3.6, PLAT_HALF = SLAB_HALF + 2;
/** The glazed entrance, recessed 1.5 m behind the wall between the middle columns' piers (192: glass doors
 * either side of a pier, a stair seen through them), up to 4.0 m. */
export const ENT_HALF = PITCH - PIER / 2, ENT_D = -1.5, ENT_TOP = 4.0;

// ---- the walls ---------------------------------------------------------------------------------------------
/** The piers along a wall: on the east side every 3.8 m from the south corner (so one stands at the
 * entrance's middle); on every other side spaced evenly at about 3.8 m with a half pier at each corner. Two
 * piers closer than a window strip needs are one. */
function piersOf(k, l) {
  let s;
  if (k === EAST) {
    s = [];
    for (let v = 0; v < l - 0.1; v += PITCH) s.push(v);
    s.push(l);
  } else {
    const n = Math.max(1, Math.round(l / PITCH));
    s = Array.from({ length: n + 1 }, (_, j) => (j * l) / n);
  }
  // spans of solid pier, [a, b], clamped to the wall
  const spans = s.map((v) => [Math.max(0, v - PIER / 2), Math.min(l, v + PIER / 2)]);
  const out = [spans[0]];
  for (const sp of spans.slice(1)) {
    const last = out[out.length - 1];
    if (sp[0] - last[1] < 1.8) last[1] = sp[1];
    else out.push(sp);
  }
  return out;
}

/** The walls: { p, q, t, n, l, piers: [[a, b]], strips: [{ a, b, wide, entrance }] }. A strip is the recess
 * between two piers; `wide` over the entrance (192: wide windows there), `entrance` where the glazed
 * entrance takes its ground storey. */
export const WALLS = RING.map((p, k) => {
  const q = RING[(k + 1) % RING.length], f = frameOf(p, q);
  const piers = piersOf(k, f.l);
  const strips = [];
  for (let j = 0; j + 1 < piers.length; j++) {
    const a = piers[j][1], b = piers[j + 1][0], m = (a + b) / 2;
    const mid = k === EAST && Math.abs(m - ENT_S) < PITCH;
    strips.push({ a, b, wide: mid, entrance: mid });
  }
  return { k, p, q, ...f, piers, strips };
});

/** The windows of a strip: [s0, s1, lights]: a pair with the mullion strip between, or one wide window. */
export function windowsOf(st) {
  if (st.wide) return [[st.a + EDGE, st.b - EDGE, WIDE_LIGHTS]];
  const w = (st.b - st.a - MULL - 2 * EDGE) / 2, m = (st.a + st.b) / 2;
  return [[st.a + EDGE, st.a + EDGE + w, LIGHTS], [m + MULL / 2, m + MULL / 2 + w, LIGHTS]];
}

/** The map point [x, z] of the point s along wall f, d out of it. */
export const at = (f, s, d) => [f.p[0] + s * f.t[0] + d * f.n[0], f.p[1] + s * f.t[1] + d * f.n[1]];
