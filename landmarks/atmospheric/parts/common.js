// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf, inset, orient } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-2534125), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-319.6, 38.7];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 大气科学学院 (RELATION-2534125); the map's block is 18 m high (osm-levels, not measured)
  "RELATION-2534125": { outer: [[9.2, -23.2], [-23.2, -9.7], [-9.3, 23.2], [23.1, 9.7]], holes: [[[11.4, 5.3], [4.3, -11.5], [-12.0, -4.6], [-4.8, 12.2]]], mapHeight: 18 },
  // B: 大气科学学院 (RELATION-9602133); the map's block is 18 m high (osm-levels, not measured)
  "RELATION-9602133": { outer: [[-2.1, 40.3], [11.7, 73.0], [44.1, 59.5], [30.3, 26.7]], holes: [[[25.4, 38.0], [9.1, 44.9], [16.4, 62.1], [32.7, 55.2]]], mapHeight: 18 },
  // C: 大气科学学院 (RELATION-9602134); the map's block is 18 m high (osm-levels, not measured)
  "RELATION-9602134": { outer: [[61.1, 52.4], [94.1, 38.6], [80.3, 5.8], [47.4, 19.6]], holes: [[[58.4, 24.1], [65.7, 41.3], [82.9, 34.0], [75.6, 16.8]]], mapHeight: 18 },
  // D: 大气科学学院 (WAY-608727907); the map's block is 18 m high (osm-levels, not measured)
  "WAY-608727907": { outer: [[44.5, -8.9], [55.2, 16.0], [66.8, 11.1], [52.1, -23.1], [29.4, -13.5], [33.4, -4.2]], holes: [], mapHeight: 18 },
};

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];

/** The three courtyard blocks, square rings about 35 m a side round a court about 18 m a side, all alike (panoramas
 * 76, 69, 38, 66 see A and B; nothing sees C). Each outer face has a plain panel at one corner, over the three
 * upper storeys, and the windows run to a short plain end at the other: on A the panel is at the face's start (the
 * ring's order: panorama 38 sees it at A's west corner on the south-west face, panorama 76 at the south corner on
 * the south-east face), on B at its end (panorama 69 sees it at B's south corner on the west face, panorama 76 at
 * the west corner on the north face). The two are mirror images about the gap between them; C, unseen, is drawn
 * as A, the mirror of B across the complex. `box` only on A: the low tiled block at its south corner (panorama 76).
 * The court: the hole, turned clockwise so that its walls' outward points into the court. */
const courtyard = (id, panel, box = false) => {
  const r = RINGS[id];
  return { id, outer: orient(r.outer), hole: [...orient(r.holes[0])].reverse(), panel, box };
};
export const BLOCKS = [courtyard("RELATION-2534125", "start", true), courtyard("RELATION-9602133", "end"), courtyard("RELATION-9602134", "start")];
/** The low wing D: an L of dark grey brick on the north-east (panorama 66 sees its north face). */
export const WING = orient(RINGS["WAY-608727907"].outer);

/** A ring moved inward by d (outward when negative), its points still in the outline's order. */
export const ringAt = (ring, d) => (d === 0 ? ring : inset(ring, d));

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (14.6, 13.6): the map's ground under the outlines is
 * 3.5 m below the door's at the lowest (C's west corner) and 2.4 m above it at the highest (D's north-east
 * corner), so FOOT is at most -4.5. */
export const FOOT = -4.5;

/** Five storeys and a dark attic band over them (panoramas 66, 69, 38, 76: two storeys of tall piers, then three
 * storeys that each stand out over the one below, the top one at the outline). The base's two storeys are taken
 * at 4.5 m (a teaching and laboratory block with a tall ground storey), the three upper ones at 4.0 m (panorama 38 reads
 * a storey as 3.6 to 3.9 m at its distance; panorama 66 the base as about two storeys). The total is checked by angle: panorama 38 (73 to 78 m from A's south-west face, its place fitted to A's two corners) reads
 * the top storey's fascia at +14.2 degrees and the attic's top at +16.2 (20.1 to 21.3 m and 22.9 to 24.3 m);
 * panorama 69 (52 m from B's south corner) reads them at +23.5 and +25.4 degrees (24.4 and 26.5 m over its own
 * ground, which stands a metre or two lower than B's foot there, as the hedge at the foot reads +1 to +2
 * degrees). */
export const BASE_TOP = 9.0;
export const FLOORS = [9.0, 13.0, 17.0];
export const STOREY = 4.0;
/** The top storey's roof slab, a deep fascia at the outline (all the panoramas). */
export const FASCIA = [20.6, 21.0];
/** The dark attic band over it, set back ATTIC_IN from the outline (panorama 38's close cut: it stands in from the
 * fascia at both ends of A's south-west face; panorama 69: the same on B). It reads close to a storey tall in
 * both; its top at 24.6 lies between the two panoramas' readings (above). */
export const ATTIC = [21.0, 24.6], ATTIC_IN = 1.0;

/** The steps outward, storey by storey (panoramas 76 close by: each slab's soffit about a metre deep): the top
 * storey's face at the outline, the one under it STEP in, the lowest upper storey 2 STEP in, and the base's piers
 * 3 STEP in. The outline is what an aerial photograph sees: the top. */
export const STEP = 1.1;
export const OFFSET = { 17.0: 0, 13.0: STEP, 9.0: 2 * STEP };
export const PIER_FACE = 3 * STEP;

/** An upper storey's parts, from its floor: the slab SLAB thick at its face, a plain spandrel up to SILL a little
 * in (SPAN_IN), the window wall CORE behind the face, the windows from SILL to STOREY - HEAD_GAP, fins FIN wide
 * between them standing out to FIN_OUT (panorama 76's close cuts: short square piers between the windows). */
export const SLAB = 0.5, SPAN_IN = 0.15, SILL = 0.8, CORE = 0.9, HEAD_GAP = 0.3, FIN = 0.55, FIN_OUT = 0.22;
/** The dark rail panel across the foot of each window, between the fins (panoramas 69 and 38: a dark band under
 * each row of windows; panorama 76: metal rails on the slabs). */
export const RAIL = [0.75, 1.35], RAIL_D = -0.5;

/** The bays: about BAY wide (panorama 38 sees six windows in about 13.5 m on A's south-west face, panorama 69
 * seven on B's west face), between a plain PANEL at one corner (about 6.5 m: panorama 38) and a short plain END
 * at the other (about 1.6 m). The base's piers stand under the fins, on the same rhythm, along the whole face. */
export const BAY = 2.3, PANEL = 6.5, END = 1.6;

/** The base: square piers PIER wide and PIER_D deep from PIER_FACE, the window wall behind them, two rows of
 * windows (panorama 76: windows between the piers in both storeys, a band between). */
export const PIER = 1.1, PIER_D = 0.95, BASE_ROWS = [[0.7, 3.8], [5.2, 8.35]];

/** The bay places along an outer face of length l (at the outline): the fins' places, and the windows' spans. */
export function bays(l, panel) {
  const a = panel === "start" ? PANEL : END, b = l - (panel === "start" ? END : PANEL);
  const n = Math.max(1, Math.round((b - a) / BAY)), w = (b - a) / n;
  const fins = Array.from({ length: n + 1 }, (_, i) => a + i * w);
  const windows = Array.from({ length: n }, (_, i) => [a + i * w + FIN / 2, a + (i + 1) * w - FIN / 2]);
  return { a, b, w, fins, windows };
}

/** The wing D: three storeys of dark grey brick (panorama 66, its place fitted to A's two north corners and D's
 * east end: the parapet at +15.6 degrees at 48.6 m, 15.2 m), with a light railing on the roof. */
export const WING_TOP = 15.2, WING_ROOF = 14.6, WING_FLOORS = [0, 4.4, 8.8];

/** The walls of a ring, each from p to q with its frame. */
export const wallsOfRing = (ring) => ring.map((p, k) => ({ p, q: ring[(k + 1) % ring.length], ...frameOf(p, ring[(k + 1) % ring.length]) }));
