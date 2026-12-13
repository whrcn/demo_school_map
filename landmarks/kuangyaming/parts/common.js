// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-369860110), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [197.1, -97.8];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 匡亚明学院 (WAY-369860110); the map's block is 10 m high (estimated, not measured)
  "WAY-369860110": { outer: [[-13.1, -34.4], [-36.6, -6.1], [10.1, 32.3], [40.6, -4.3], [27.4, -15.1], [9.1, 7.0], [-9.8, -8.5], [1.6, -22.3]], holes: [], mapHeight: 10 },
};

/** A U open to the north-east. The points as the pack names them: A0 the north corner and A1 the west corner (the
 * north-west face between them), A2 the south corner (the south-west face from A1 to A2, 60.5 m, along the road),
 * A3 the east corner (the south-east face from A2 to A3), A4 the south-east arm's north end, A5 and A6 the court's
 * two inner corners, A7 the north-west arm's east end. */
export const OUTER = RINGS["WAY-369860110"].outer;
export const [A0, A1, A2, A3, A4, A5, A6, A7] = OUTER;

/** The plan's own axes: U along the south-west face (A1 to A2, to the south-east), V square to it (to the
 * north-east, into the U). Measured in them from A1 the outline is very nearly square: the south-west bar is 18.7 m
 * deep (u 0 to 60.5), the north-west arm 19.2 m wide (v to 36.6), the south-east arm 17.1 m wide (u 43.5 to 60.6,
 * v to 47.3), the court between the arms 24 m wide. */
export const U = frameOf(A1, A2).t;
export const V = [U[1], -U[0]];
/** A point given in the plan's axes (u, v from A1). */
export const uv = (u, v) => [A1[0] + U[0] * u + V[0] * v, A1[1] + U[1] * u + V[1] * v];
export const BAR = 18.7, ARM_NW = [0, 19.2], ARM_SE = [43.5, 60.6];

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (25.4, 14.0, the middle of the south-east face): the
 * map's ground under the outline is 4.3 m below the door's at the lowest (the west corner, A1) and 1.2 m above it
 * at the highest (the east corner, A3), so FOOT is at most -5.0. */
export const FOOT = -5.0;

/** Four storeys. Panorama 72 (on the road off the south corner) counts them on the south-west face: a ground storey
 * of tall openings between grey piers, two storeys of grey brick, and a top storey of red brick under a deep eave
 * (in the face's north-west half a row of loggias with red piers). Panorama 39 sees four rows of windows in grey
 * brick. The angles of the eave from panorama 72 (+42.9 degrees at the face's south-east end, which is where the
 * face is nearest; the face 19.8 m away on the plan) give the eave some 20 m over the road: storeys of 4.7 m, more
 * than a teaching block has (the panorama's place is likely some metres nearer than recorded). So the storeys are
 * taken as a teaching block's: a ground storey of 4.4 m, two of 4.0 m and the top one of 3.45 m to the soffit (the
 * red storey's base reads at 0.8 of the eave's height from panorama 72), the ground floor 0.45 m over the road. */
export const FLOORS = [0.45, 4.85, 8.85];
/** The grey string course at the red storey's base, the red storey, the eave's soffit. */
export const BAND = [12.85, 13.15], RED_TOP = 16.6, SOFFIT = [16.6, 16.75];
/** The eave: deep and flat, a pale soffit and a white fascia (panorama 72, under it; panorama 40 sees its white edge
 * from the west), standing about 1.5 m out (panorama 72: about a third of the red storey's height, seen from below). */
export const EAVE = { out: 1.5, fascia: [16.45, 17.25], thick: 0.12 };
/** The roof: hipped, dark grey (panorama 40: a grey hipped roof over the white eave at the west corner, its slopes
 * standing some 1.5 degrees over the eave seen from 56 m, which needs a slope of about 26 degrees: a rise of 5.4 m
 * over the bar's half depth and the eave). */
export const ROOF = { y: 17.25, over: 1.62, slope: Math.tan((26 * Math.PI) / 180) };

/** The walls' depths: the brick from BACK to the outline; the red storey set back RED_IN behind the grey face
 * (panorama 72: the grey coping stands proud of it); the core (a solid of the grey brick that the openings show
 * at their backs) CORE behind the outline. */
export const BACK = -0.5, RED_IN = 0.25, CORE = 0.75;

/** The windows, by one rule on every face (panorama 72 sees the south-west face's; no reference shows the others
 * well): bays about BAY wide, MARGIN kept blank at each end. Grey storeys: a window GREY.w wide, sill and head over
 * its floor; red storey: a pair of lights RED.w wide with a mullion. */
export const BAY = 3.9, MARGIN = 2.2;
export const GROUND = { w: 1.6, sill: 1.1, head: 3.7 };
export const GREY = { w: 1.5, sill: 0.95, head: 3.05 };
export const RED = { w: 2.5, sill: 13.75, head: 15.95 };

/** The south-west face (A1 to A2), along the road. The entrance (panorama 72: a recessed ground storey behind
 * square grey piers, bearings 346 to 357 degrees, which the fitted place puts 14 to 31 m from A1) is ENTRY: from
 * s0 to s1 along the face, recessed by depth. The face's last END metres to the south corner are blank grey brick
 * in all three grey storeys (panorama 72: bearings 30 to 50 degrees, close), the red storey running on over them. */
export const ENTRY = { s0: 15.0, s1: 29.0, depth: 2.6, piers: 4, pier: 0.9 };
export const END = 8.4;
/** The loggias of the red storey on the south-west face (panorama 72: from the face's north-west end to bearing 1
 * degree, some 35 m from A1 on the fitted place): a row of deep recesses between red piers, a solid grey parapet
 * across their fronts, glass doors at their backs. They take the bays whose middles are within LOGGIA.s1 of A1. */
export const LOGGIA = { s1: 35, depth: 1.7, pier: 0.9, rail: 1.05 };

/** The loggias' openings [[a, c], ...] on a wall l long (the south-west face): the red storey's bays whose middles
 * are within LOGGIA.s1 of its start, each the bay less a pier. */
export function loggiaBays(l) {
  const cs = bays(MARGIN, l - MARGIN), step = cs[1] - cs[0];
  return cs.filter((c) => c < LOGGIA.s1).map((c) => [c - (step - LOGGIA.pier) / 2, c + (step - LOGGIA.pier) / 2]);
}

/** Window centres on a stretch of wall from s0 to s1: bays about BAY wide. */
export function bays(s0, s1, bay = BAY) {
  const n = Math.max(1, Math.round((s1 - s0) / bay)), step = (s1 - s0) / n;
  return Array.from({ length: n }, (_, k) => s0 + (k + 0.5) * step);
}

/**
 * A wall of `material` along w from s0 to s1, from d0 to d1 out of the outline, from y0 to y1, with openings
 * [a, b, y0, y1] left out of it: the solid is cut in upright strips at the openings' sides, and each strip is
 * the height less the openings over it.
 */
export function pierced(x, material, w, s0, s1, d0, d1, y0, y1, holes = []) {
  const hs = holes.map(([a, b, c, e]) => [Math.max(a, s0), Math.min(b, s1), Math.max(c, y0), Math.min(e, y1)]).filter(([a, b, c, e]) => b - a > 0.01 && e - c > 0.01);
  const cuts = [...new Set([s0, s1, ...hs.flatMap(([a, b]) => [a, b])])].sort((p, q) => p - q);
  for (let i = 0; i + 1 < cuts.length; i++) {
    const u = cuts[i], v = cuts[i + 1];
    if (v - u < 1e-3) continue;
    const over = hs.filter(([a, b]) => a <= u + 1e-6 && b >= v - 1e-6).map(([, , c, e]) => [c, e]).sort((p, q) => p[0] - q[0]);
    let y = y0;
    for (const [c, e] of over) {
      if (c - y > 0.01) x.add(material, w.p, w, u, v, d0, d1, y, c);
      y = Math.max(y, e);
    }
    if (y1 - y > 0.01) x.add(material, w.p, w, u, v, d0, d1, y, y1);
  }
}
