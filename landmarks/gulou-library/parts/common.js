// University Library (图书馆), Gulou campus: its outline, its sizes and the rules of its walls.
// Frame of the map: x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door.
// Nanjing has no LiDAR that anyone can open: the plan is OpenStreetMap's outline, and every height here is
// estimated. The references (outside the repository, numbered in the pack):
//   193  Wikimedia Commons, 董辰兴, CC BY-SA 4.0, "南京大学鼓楼校区图书馆" (2012): the entrance front, looking up
//        at it from across the road before it, a little from its north end: the wide glazed entrance under a
//        thick canopy at the top of steps, and three storeys over it in a grid of pale piers and bands, each bay
//        a recessed grey panel beside a pair of white louvred windows; a tall plain band at the top. Plane
//        trees and pines hide the ground storey away from the entrance. A tall tower stands far behind it.
//   066  Wikimedia Commons, User:Vmenkov, CC BY-SA 3.0 (2011): the north side of 校史博物馆, and on its right a
//        plain pale wall a few metres from that museum's west end: the west wing's east side, where it faces the
//        museum.
// No Street View panorama shows it (all three stand more than 200 m away, behind other buildings and trees).
// Facts in words (zh.wikipedia, 南京大学图书馆; lib.nju.edu.cn, 鼓楼馆): the building was begun in 1979, about
// 16,000 m² (22,100 m² after the works of 2001); the ground floor has a hall with the service desk between a
// north area and a south area; rooms are numbered up to 421 (four floors).
//
// Which front 193 shows: the west wing's west side, A0 to A1. (1) The tower behind the roof is 蒙民伟楼 (113.6 m,
// 14 m east of the outline): from the road west of the west wing it stands right behind the roof, a little
// left of the middle, as in 193; from any other side it would stand far to one side or behind the camera.
// (2) Only that side has room before it for the plaza, the road and the plane trees of 193 (a path 6 m and a
// road 25 m west of it on the map); the south side has 南教学楼 12 m before it, the west wing's east side has
// 校史博物馆 5 m before it (066). (3) 193's front is long and straight with no step, as A0 to A1 is (83 m).
// (4) The ground floor's hall lies between a north and a south area (lib.nju.edu.cn): the entrance in the middle
// of a long north-south side. So the entrance is drawn in the middle of A0 to A1.
// The outline's area is 4,005 m²: four floors of it are 16,020 m², the 16,000 m² of the building of 1979. So
// every block is drawn four storeys high, to one height; no photograph shows the other blocks.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778617), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16719.4, -7015.8];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf).
 * A0 to A1 the west wing's west side (193, the entrance front); A1, A2 the west wing's south end; A2, A3 a step
 * out; A3 to A4 the south block's south side; A4, A5 its east end; A5 to A13 the east block and its steps;
 * A13, A14 the south block's north side; A14 to A15 the west wing's east side (066 where it faces 校史博物馆);
 * A15, A0 the west wing's north end. */
export const RINGS = {
  // A: 南京大学图书馆（鼓楼） (WAY-88778617); the map's block is 10 m high (estimated, not measured)
  "WAY-88778617": { outer: [[-39.8, -51.1], [-29.2, 31.2], [-10.1, 28.7], [-9.1, 36.5], [57.7, 27.9], [55.6, 12.1], [32.0, 15.1], [31.1, 8.1], [38.9, 7.1], [35.6, -18.3], [4.4, -14.3], [7.7, 10.8], [15.0, 9.9], [15.9, 16.7], [-5.8, 19.4], [-15.4, -54.2]], holes: [], mapHeight: 10 },
};
export const RING = RINGS["WAY-88778617"].outer;

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. The map's ground (SRTM) rises 4.2 m from the foot of the entrance steps (18.1 m
 * above sea level) to the east block (22.3 m). The model's y = 0 is the foot of the steps, but the map stands it
 * on its ground at an anchor inside the outline, (-15, 0), where the map's ground is 20.2 m: there pack.py
 * ground gives the ground under the outline's points 0.4 m below to 2.2 m above y = 0, and at the steps 2.1 m
 * below. So the entrance front stands 2.1 m over the map's ground there and the east block is covered 2.2 m.
 * FOOT is 0.5 m under the lowest, the steps' foot on the map. */
export const FOOT = -2.6;
// Scale (193). The photograph looks up at the entrance from across the road; its horizon is near the people's
// heads, low in the picture. Over the canopy, a storey (band to band) is about 185 px of the 1600 px copy and a
// bay 171 px: the bays are 0.93 of a storey. The storeys are counted there: the entrance storey and three over
// it. A storey is given a usual library storey's 4.2 m; every height is read in storeys from that.
/** A storey over the entrance storey (estimated: a usual library storey; 193 gives the proportions). */
export const STOREY = 4.2;
/** The ground floor, at the top of the entrance steps (193: six risers, about 0.9 m). */
export const FLOOR = 0.9;
/** The entrance storey (193: from the steps' top to the band at the canopy 1.15 storeys at its own scale, which
 * is a little larger, lower in the picture: about 5.0 m). */
export const GROUND = 5.0;
/** The floors: the ground floor and the three over it. */
export const FLOORS = [FLOOR, FLOOR + GROUND, FLOOR + GROUND + STOREY, FLOOR + GROUND + 2 * STOREY];
/** The flat roof's slab, over the fourth storey. */
export const ROOF = FLOOR + GROUND + 3 * STOREY;
/** The pale band at each floor: from 0.2 m under the floor to 0.4 m over it (193: about 0.6 m, a seventh of a
 * storey). The top one is the foot of the parapet. */
export const BAND = [-0.2, 0.4];
/** The rows of openings of each storey, [foot, head]: from band to band (193: the panels and louvres fill a
 * storey but its band). The entrance storey's from a low sill 0.3 m over the floor. */
export const ROWS = FLOORS.map((f, k) => [k === 0 ? f + 0.3 : f + BAND[1], (FLOORS[k + 1] ?? ROOF) + BAND[0]]);
/** The parapet's top (193: a plain band 2.9 m tall over the top row's heads, 125 px at 185 px a storey). */
export const TOP = ROOF + 2.7;

// ---- the walls' rule (193) ---------------------------------------------------------------------------------
/** Wall depth: the piers' and bands' face is on the outline; the body behind them stands this far inside. */
export const SKIN = 0.6;
/** A bay, 4.0 m (193: 0.93 of a storey): a recessed grey panel 1.55 m wide, a pier, two white louvred windows
 * 0.9 m wide with a thin fin between them, a pier. Piers 0.25 m. */
export const PIER = 0.25, PANEL = 1.55, LOUVRE = 0.9, FIN = 0.15;
export const BAYW = PANEL + PIER + 2 * LOUVRE + FIN + PIER;
/** A plain pier at each end of a wall at least this wide. */
export const END_MIN = 0.6;

/** The bays of a wall of length l: their starts along it, centred, with plain piers at the ends. */
export function bays(l) {
  const n = Math.max(0, Math.floor((l + PIER - 2 * END_MIN) / BAYW));
  const used = n * BAYW - PIER, e = (l - used) / 2;
  return Array.from({ length: n }, (_, k) => e + k * BAYW);
}

// ---- the entrance (193), in the middle of A0 to A1 -----------------------------------------------------------
/** The entrance's wall and the four bays it takes in the entrance storey (193: the canopy about four bays wide,
 * the glazed wall under it). */
export const ENTRY_WALL = 0;
const W0 = frameOf(RING[0], RING[1]);
const B0 = bays(W0.l);
const MIDB = Math.floor(B0.length / 2) - 2;
export const ENTRY = [B0[MIDB] - PIER, B0[MIDB + 3] + BAYW];
export const ENTRY_C = (ENTRY[0] + ENTRY[1]) / 2;
/** The canopy (193): a thick pale slab at the foot of the second storey's band, 0.3 m wider than the four bays
 * each end, its front 3.0 m out; its edge 0.9 m thick. */
export const CANOPY = { s0: ENTRY[0] - 0.3, s1: ENTRY[1] + 0.3, out: 3.0, y0: FLOORS[1] - 0.75, y1: FLOORS[1] + 0.15 };
/** The glazed porch before the doors (193: about 5.2 m wide and 3 m tall, a little north of the middle, standing
 * forward of the glazed wall). */
export const PORCH = { s0: ENTRY_C - 1.0 - 2.6, s1: ENTRY_C - 1.0 + 2.6, out: 1.6, top: FLOOR + 3.0 };
/** The steps (193: six risers across the entrance, from 2.6 m beyond the canopy's north end to 1.2 m short of its
 * south end); the landing at the floor's level reaches 2.4 m out. */
export const STEPS = { s0: CANOPY.s0 - 2.6, s1: CANOPY.s1 - 1.2, landing: 2.4, n: 6, tread: 0.35 };
/** The door: the foot of the steps on the entrance's middle. */
export const DOOR_OUT = STEPS.landing + (STEPS.n - 1) * STEPS.tread;

// ---- the plain stretch (066) -----------------------------------------------------------------------------
/** The west wing's east side (A14 to A15) where it faces 校史博物馆 5 m away: a plain pale wall (066), from
 * 2 m south of the museum's south side to 2 m north of its north side. */
export const PLAIN = { wall: 14, s0: 35.3, s1: 67.8 };

// ---- the walls --------------------------------------------------------------------------------------------
/** Each wall of the outline with its frame and its bays. */
export const WALLS = RING.map((p, k) => {
  const q = RING[(k + 1) % RING.length], f = frameOf(p, q);
  return { k, p, q, ...f, bays: bays(f.l) };
});

/** The model point [x, z] of the point s along wall f and d out of it. */
export const at = (f, s, d) => [f.p[0] + s * f.t[0] + d * f.n[0], f.p[1] + s * f.t[1] + d * f.n[1]];
