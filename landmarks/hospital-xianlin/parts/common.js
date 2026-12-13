// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-8455051), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-488.4, -201.6];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 南京大学医院 (RELATION-8455051); the map's block is 10 m high (estimated, not measured)
  "RELATION-8455051": { outer: [[-37.9, -4.5], [-24.9, 28.8], [37.8, 4.6], [24.9, -28.9]], holes: [[[-8.4, -5.5], [-23.1, 0.4], [-19.4, 9.5], [-4.7, 3.6]], [[10.7, -12.3], [5.1, -10.2], [8.5, -1.3], [14.1, -3.4]]], mapHeight: 10 },
};

/** The outline's corners: the west (A0), south (A1), east (A2) and north (A3) corners; the west court's (hole a)
 * north-east, north-west, south-west and south-east corners; the light well's (hole b) the same. */
const R = RINGS["RELATION-8455051"];
export const [A0, A1, A2, A3] = R.outer;
export const [AA0, AA1, AA2, AA3] = R.holes[0];
export const [AB0, AB1, AB2, AB3] = R.holes[1];

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });

/** Where the line through p and q meets the line through a and c. */
function meet(p, q, a, c) {
  const d1 = [q[0] - p[0], q[1] - p[1]], d2 = [c[0] - a[0], c[1] - a[1]];
  const den = d1[0] * d2[1] - d1[1] * d2[0];
  const s = ((a[0] - p[0]) * d2[1] - (a[1] - p[1]) * d2[0]) / den;
  return [p[0] + d1[0] * s, p[1] + d1[1] * s];
}

/** The west wing: panorama 41 sees the roof's dark coping step down about 0.8 m some 12 to 14 m from the south
 * corner (A1), and the upper windows west of the step shorter. The west court's west side (AA1 to AA2) lies
 * 12 m from that end, so the step is drawn there, across the whole depth: the line through AA1 and AA2 meets the
 * south face at C1 and the north face at C0. That the step runs right across the building is a guess. */
export const C1 = meet(AA1, AA2, A1, A2);
export const C0 = meet(AA1, AA2, A3, A0);

/** The two blocks' plans, anticlockwise on the map. The main block holds the west court as a notch on its west
 * side (the court's west wall is the west wing's) and the light well (hole b) as a hole. */
export const WEST = [A0, A1, C1, C0];
export const MAIN = [C1, A2, A3, C0, AA1, AA0, AA3, AA2];
export const WELL = [AB0, AB3, AB2, AB1]; // the light well, clockwise on the map: its walls face into it
/** The whole outline, and the west court clockwise on the map (its walls face into it). */
export const R_OUTER = R.outer;
export const R_COURT = [AA0, AA3, AA2, AA1];

/** The walls, each from p to q with its frame (t along, n out of the building, l length). */
export const WALL = {
  south: wall(C1, A2), // the main front, on the forecourt (panoramas 41, 92)
  east: wall(A2, A3), // not seen
  north: wall(A3, C0), // not seen
  westN: wall(C0, AA1), // the main block's west face over the west wing's roof, north of the court
  westS: wall(AA2, C1), // and south of it
  courtN: wall(AA1, AA0), // the west court's faces: not seen
  courtE: wall(AA0, AA3),
  courtS: wall(AA3, AA2),
  wSouth: wall(A1, C1), // the west wing's south face (panorama 41, partly behind trees)
  wWest: wall(A0, A1), // not seen
  wNorth: wall(C0, A0), // not seen
  wCourt: wall(AA2, AA1), // the west wing's face on the court: not seen
};
export const WELL_WALLS = WELL.map((p, k) => wall(p, WELL[(k + 1) % WELL.length]));

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (8.74, 22.63), the foot of the entrance steps: the map's ground under the outline is
 * 3.6 m below the door's at the lowest (the west corner) and 0.6 m above it at the highest (the east corner). */
export const FOOT = -4.5;
/** The ground floor stands four steps over the forecourt (panorama 41 reads about 0.6 m of steps in front of the
 * canopy; panorama 92, close by, counts four risers). */
export const FLOOR = 0.6;
/**
 * Two storeys (panoramas 41 and 92). Panorama 41, square in front of the entrance, reads in its narrow cut the
 * forecourt at the foot of the steps, the ground storey's windows, the upper storey's windows and the dark
 * coping in the proportions 0 : 1.0-4.0 : 5.0-8.1 : 9.45-10.1, at a scale that makes the whole 10.1 m tall. Its
 * recorded place (25 m from the front) would make the building only 7 m tall, too low for two storeys of a
 * clinic; its distance is taken as about 37 m (its place is uncertain by some 10 m) and the storeys as about
 * 4.6 m, which agrees with the campus map's own 10 m block.
 */
export const GROUND_WIN = [1.0, 4.0], UPPER_FLOOR = 4.6, UPPER_WIN = [5.0, 8.1];
/** The top of the coping, the coping band's foot, and the flat roof's top behind the parapet (not seen). */
export const TOP = 10.1, COPE = 9.45, ROOF = 9.2;
/** The west wing: its coping about 0.8 m lower, its upper windows shorter (panorama 41, cut at bearing 318). */
export const W_TOP = 9.3, W_COPE = 8.8, W_ROOF = 8.4, W_UPPER_WIN = [5.3, 7.5];

/** The bays: openings OPEN wide on a rhythm of BAY (panorama 41's narrow cut: openings about 2.4 m wide, 3.8 m
 * apart), each a window and, in most, a dark grey tiled panel beside it in the same recessed opening. */
export const BAY = 3.8, OPEN = 2.4;

/** The depths, outward positive: the pale tiled wall from WALL_BACK to the outline; the glass behind the walls'
 * openings CORE in; the dark panels PANEL in, their back at PANEL_BACK. */
export const WALL_BACK = -0.5, CORE = 0.4, PANEL = 0.12, PANEL_BACK = -0.46;

/** The main entrance, on the south face, in the middle of the whole front (A1 to A2): panorama 41 stands square
 * in front of it (its recorded place is 32.9 m from A1 along the front, the middle being 33.6 m), and fitting
 * panorama 92's bearings to the front's corners puts it between 34 and 40 m. ENTRY.s is measured from C1. The
 * recessed glass under the canopy is ENTRY.w wide; the canopy's dark fascia CANOPY.w wide, CANOPY.d deep, from
 * CANOPY.y0 to CANOPY.y1; its thinner slab runs on past the fascia to SLAB.w (panorama 41, narrow cut). */
const FRONT = frameOf(A1, A2);
const S_C1 = (C1[0] - A1[0]) * FRONT.t[0] + (C1[1] - A1[1]) * FRONT.t[1];
export const ENTRY = { s: FRONT.l / 2 - S_C1, w: 13.4 };
export const CANOPY = { w: 12.0, d: 4.6, y0: 3.95, y1: 4.65, cols: 8.0 };
export const SLAB = { w: 16.2, y0: 4.3, y1: 4.55, d: 1.3 };
/** The platform under the canopy at FLOOR and its steps (panoramas 41 and 92: four steps across the front); a
 * ramp with a steel rail runs down east from the platform along the wall (RAMP: its length and width). */
export const STEPS = { w: 17.0, d: 5.4, n: 4, tread: 0.32 };
export const RAMP = { l: 9.0, w: 1.8 };

/** A closed plan with each side moved inward by its own distance (d[k] for the side from point k to k + 1; a
 * single number for all): each point where its two moved sides meet. Inward is to the left of the way a side
 * goes (for a ring that goes clockwise on the map, as the light well's, that is away from the ring's inside). */
export function insetBy(plan, d) {
  const n = plan.length, dk = (k) => (Array.isArray(d) ? d[k] : d);
  const line = (k) => {
    const p = plan[k], q = plan[(k + 1) % n], f = frameOf(p, q);
    return { p: [p[0] - f.n[0] * dk(k), p[1] - f.n[1] * dk(k)], t: f.t };
  };
  return plan.map((_, k) => {
    const a = line((k + n - 1) % n), b = line(k);
    const den = a.t[0] * b.t[1] - a.t[1] * b.t[0];
    if (Math.abs(den) < 1e-9) return b.p;
    const s = ((b.p[0] - a.p[0]) * b.t[1] - (b.p[1] - a.p[1]) * b.t[0]) / den;
    return [a.p[0] + a.t[0] * s, a.p[1] + a.t[1] * s];
  });
}

/** The pale wall's material. */
export const WALL_MAT = "renderGrey"; // the nearest the kit has to the pale warm grey tiles
