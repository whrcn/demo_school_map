// Teaching Building 1 (公共教学楼一区), Xianlin campus: the outlines, the heights and the helpers every part
// uses. x east, y up, z south, metres about the unit's centre. y = 0 is the ground at the door (the foot of
// the stairs in the south portal). Every height is an estimate from photographs: docs/CONTRACT.md says how.
import { frameOf } from "../../kit/plan.js";

export const CENTRE = [131.9, -662.9];
export const RINGS = {
  // A: 公共教学楼一区 (RELATION-2531860); the map's block is 18 m high (osm-levels, not measured)
  "RELATION-2531860": { outer: [[-46.4, -23.1], [-37.0, 36.2], [46.4, 23.1], [37.0, -36.2]], holes: [[[-26.4, 14.3], [30.0, 5.3], [26.2, -18.1], [-30.2, -9.1]]], mapHeight: 18 },
  // B: 公共教学楼一区 (WAY-189263726); the map's block is 10.8 m high (osm-levels, not measured)
  "WAY-189263726": { outer: [[-9.2, -56.3], [6.4, -58.6], [11.1, -32.0], [33.8, -35.9], [25.0, -86.3], [11.9, -84.0], [13.8, -73.2], [-11.4, -69.2]], holes: [], mapHeight: 10.8 },
};
// The map's ground under the outlines is at most 2.7 m below the door's (pack.py ground): walls go down to here.
export const FOOT = -3.5;

// ---- Heights of A, the ring (five storeys: a pale base of two, a brick box of three) ----
export const STOREY = 4.45;                  // rows of windows 4.4 to 4.55 m apart (angles from panorama 2, 29 m away)
export const DECK = 4.45;                    // the court's floor: one storey up, level with the bridge panorama 4 stands on
export const BASE_TOP = 7.9;                 // where the brick box begins: 16.9 m below its top (panorama 2)
export const FLOORS = [8.9, 13.35, 17.8];    // the floors of the brick box, where the court's galleries run
export const ROOF = 22.25;                   // the roof behind the parapet: a storey over the top floor
export const TOP = 24.8;                     // the parapet: 24.5 m (panorama 2, 30 m away), 25.0 m (panorama 26, 58 m away),
                                             // 24.8 m (panorama 42, 89 m away); panorama 24 reads 20.6 m, but its place is uncertain
export const REC = [9.4, 13.85, 18.3];       // the foot of each row of recesses (panorama 2, 30 m away: 9.2, 14.1, 18.2)
export const REC_H = 3.45;                   // a recess's height (panorama 2: 3.5 to 3.9 m less the sill's shadow)
export const REC_D = 0.6;                    // its depth (seen from the bridge, panorama 4)
export const BAY = 4.2;                      // one recess and one pier: twenty to a long face
export const PIER = 0.85;
export const BASE_IN = 0.5;                  // the pale base stands this far inside the brick box's face

// ---- Heights of B, the pale block on the north side ----
export const LOW_TOP = 11.2;                 // the low wing by Teaching Building 2: its parapet (10.8 to 11.5 m, panorama 35, about 55 m away)
export const LOW_BRICK = 4.45;               // on its north face, brick with two rows of recesses over the terrace at the deck's level (panorama 35)
export const LINK_TOP = 10.0;                // the east bar's parapet on its lower faces (10.2 to 10.7 m from panorama 4)
export const HALL_TOP = 13.0;                // the hall's wall, set back over it, with a row of small windows (11.9 to 13.9 m from panorama 4)
export const HALL_IN = 1.6;                  // how far the hall's wall stands back from the faces under it (panorama 4)
export const TOWER_TOP = 21.0;               // the tall block at the north end: +26 degrees at about 40 m (panorama 35)
export const TOWER_S = 12.0;                 // its depth from the north face (it rises behind the low wing in panorama 4)
// the glass box before the tower's north face: +5.5 to +21 degrees at about 38 m (panorama 35); it leaves the
// west end of the face, which carries the hall's name, bare
export const GLASS = { y0: 5.0, y1: 15.8, east: 0.5, west: 3.6, depth: 2.4 };

// ---- A's own frame: u along the south front from its west corner, v from the south front to the north ----
const R = RINGS["RELATION-2531860"].outer, O = R[1];
export const L = Math.hypot(R[2][0] - O[0], R[2][1] - O[1]);   // 84.4 m, the south and north fronts
export const W = Math.hypot(R[0][0] - O[0], R[0][1] - O[1]);   // 60.0 m, the west and east fronts
const U = [(R[2][0] - O[0]) / L, (R[2][1] - O[1]) / L], V = [(R[0][0] - O[0]) / W, (R[0][1] - O[1]) / W];
/** The point u along the south front and v behind it, as [x, z]. */
export const at = (u, v) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1]];
/** A rectangle in A's frame as a plan that goes anticlockwise on the map. */
export const rect = (u0, u1, v0, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
const FA = frameOf(at(0, 0), at(L, 0));
/** A box in A's frame. */
export const ub = (boxes, material, u0, u1, v0, v1, y0, y1) => boxes.add(material, at(0, 0), FA, u0, u1, -v1, -v0, y0, y1);

// The court (the outline's hole, measured in A's frame) and the wings round it.
export const COURT = { u0: 13.8, u1: 70.9, v0: 20.0, v1: 43.7 };
export const GAL = 2.4;                      // the open galleries on the court's north, west and east sides
// The portal through the south wing: three bays wide, up to the foot of the top row of windows (panorama 11).
export const PORTAL = { u0: 15.0, u1: 27.2, top: REC[1] + REC_H };
export const STAIR = { v0: 1.0, steps: 30, going: 0.3 };       // the flight in the portal, up to the court's deck
// The corners that stand open on tall piers, each [u0, u1, v0, v1]: the south-west (panorama 11), the
// south-east (panorama 24) and the north-west (panorama 2, half hidden by trees). West of the portal a pale
// wall closes the south front from the open corner to the portal (panorama 11).
export const OPEN = { sw: [0, 7.0, 0, 8.0], se: [76.0, L, 0, 8.0], nw: [0, 12.6, 52.0, W] };
// The porches in the west and east fronts: v from the south front, two storeys high (panoramas 2 and 24).
export const PORCH = { depth: 3.0, west: [37, 46], east: [17, 29] };
// The deck in the court, one storey up: an L along the south wing and down the east side, [u, v] going round
// (panorama 67, taken on it: its parapets run along the south wing a few metres off, down its west edge to the
// south wing, and before the east and north galleries). The rest of the court is sunk to the ground. A short
// bridge crosses from its north end to the north gallery, `BRIDGE_N` [u0, u1].
export const DECK_L = [[13.8, 20], [68, 20], [68, 40.5], [54, 40.5], [54, 27], [13.8, 27]];
export const BRIDGE_N = [63.0, 66.0];
/** Points [u, v] in A's frame as a plan. */
export const poly = (pts) => pts.map(([u, v]) => at(u, v));

const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
// The faces of A: each goes with the outside (or the court) on its right, so that n points out of the wing.
const C = COURT;
export const FACES = {
  south: wall(at(0, 0), at(L, 0)), east: wall(at(L, 0), at(L, W)), north: wall(at(L, W), at(0, W)), west: wall(at(0, W), at(0, 0)),
  courtS: wall(at(C.u1, C.v0), at(C.u0, C.v0)), courtN: wall(at(C.u0, C.v1), at(C.u1, C.v1)),
  courtW: wall(at(C.u0, C.v0), at(C.u0, C.v1)), courtE: wall(at(C.u1, C.v1), at(C.u1, C.v0)),
};
/** How deep each wing is, from its outer face to the court. */
export const DEPTH = { south: C.v0, north: W - C.v1, west: C.u0, east: L - C.u1 };

/** The stretch a to b less the stretches in `holes`: what is left, in order. */
export function cut(a, b, holes) {
  let out = [[a, b]];
  for (const [h0, h1] of holes) {
    out = out.flatMap(([x0, x1]) => (h1 <= x0 || h0 >= x1 ? [[x0, x1]] : [[x0, Math.min(x1, h0)], [Math.max(x0, h1), x1]].filter(([p, q]) => q - p > 1e-6)));
  }
  return out;
}
