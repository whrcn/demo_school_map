// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. Three photo spheres (2018) show the building: panorama 7 from its court
// (recorded 27 m south of where it stood: fitted to (-2.0, -4.5), its heading 8.7 degrees off), panorama 55 from the
// road south-west of the main front, panorama 72 from the road west of the west corner.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187956613), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [269.3, -139.9];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 侨裕楼（外国语学院） (WAY-187956613); the map's block is 10 m high (estimated, not measured)
  "WAY-187956613": { outer: [[-9.8, 17.0], [-25.5, 3.1], [10.2, -38.5], [-0.6, -47.6], [-46.0, 5.9], [-15.8, 30.8], [39.6, 24.0], [32.4, -20.3], [24.1, -28.8], [15.7, -17.4], [20.9, 12.9]], holes: [], mapHeight: 10 },
};

/** The outline as the pack names its points: four wings round a court open to the north. A4 to A5 the main front,
 * south-west (panoramas 55 and 72); A3 to A4 the west wing's outer face, north-west (panorama 72); A5 to A6 the south
 * face; A6 A7 A8 the east wing's outer faces; the court's faces A9 to A10 (the east wing), A10 to A0 (the south
 * wing), A0 to A1 and A1 to A2 (the west wing; panorama 7). */
export const OUT = RINGS["WAY-187956613"].outer;
export const [A0, A1, A2, A3, A4, A5, A6, A7, A8, A9, A10] = OUT;

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d = 0) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });

/** Where two lines meet, each a point and a direction. */
export function meet(p, u, q, v) {
  const den = u[0] * v[1] - u[1] * v[0];
  const s = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return [p[0] + u[0] * s, p[1] + u[1] * s];
}

/** The walls of the outline, each from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const W = OUT.map((p, k) => wall(p, OUT[(k + 1) % OUT.length]));
/** How far along wall w the line x = const crosses it. */
export const onX = (w, x) => (x - w.p[0]) / w.t[0];

// ---- heights, metres above the ground at the door (y = 0, the court's ground); all estimated ------------
/** The walls go down to here. The config's `door` is an anchor in the court, (3, -3), not the entrance (see the
 * config's note): there `pack.py ground` puts the map's ground under the main front's ends (A4, A5) 1.6 and 3.1 m
 * below it, under the west wing's north end (A2, A3) 5.9 m above it. The photographs show the court and the roads
 * round the building nearly level; the map's ground (SRTM) rises 9.6 m across the outline. FOOT is as it prints. */
export const FOOT = -4.0;
/** Four storeys in the wings (panorama 7: a glazed ground storey and three storeys of loggias on every court face;
 * panorama 72: three rows of loggias over the ground storey on the north-west face; panorama 55: the same on the main
 * front). Upper storeys of 3.6 m and a ground storey of 4.2 m (panorama 7, the court face A0 to A1, read as parts of a
 * storey: the ground storey 1.1 times an upper one). Checked with angles from panorama 7, place fitted: the court
 * faces' top edges 32 to 36 degrees up at 22 m, 15 to 16.4 m; the south wing's 31.6 degrees at 21.9 m, 14.3 to 15.1 m
 * over its foot. */
export const FLOORS = [0, 4.2, 7.8, 11.4];
export const ROOF = 15.0, PARAPET = 15.7;
/** The two corner towers of the main front (at A4, panorama 72, with the name 侨裕楼 at its top; at A5, panorama
 * 55): smooth grey walls, a storey over the wings. Panorama 55 counts four rows of loggias over a hidden ground
 * storey on A5's, their heads 0.15 of the distance apart (3.8 m storeys at 26 m), its top 37.5 to 42 degrees up:
 * 18 to 20 m with the place fitted; panorama 72 puts A4's top 1.29 times as high over the camera as the wing's beside
 * it: 20.5 m. Taken as five storeys, 19.6 m to the parapet's top. */
export const TOWER_ROOF = 18.9, TOWER_TOP = 19.6;
/** The east wing: three storeys (panorama 7: a brick ground storey with red jambs, a first storey of loggias behind
 * white rails, a glazed top storey standing out over them on a pale slab, a thin roof slab; its top 28.6 degrees up at
 * 22 m: 12.4 m over its foot). The first floor at E_MID, the slab from E_BAND to E_UP, the roof at E_ROOF, its slab's
 * top E_TOP; the two lower storeys stand E_BACK behind the glazing on the court face. */
export const E_MID = 3.8, E_BAND = 7.4, E_UP = 7.8, E_ROOF = 11.4, E_TOP = 12.0, E_BACK = 1.2;

// ---- the parts' plans --------------------------------------------------------------------------------------
/** The passage through the south wing (panorama 7: open at the ground, three bridges over it, the top one a red frame
 * under a roof; panorama 55: its red frames right of the A5 tower). Panorama 7 puts it from x -4 to 1 on the court
 * face, panorama 55 from about x -8 on the south face: taken straight, from x PW to PE. */
export const PW = -7.0, PE = -2.0;
/** The A5 tower: from A5 along the south face to the passage, T5_SW along the main front, T5_D deep (panorama 55: its
 * south face about 7 to 9 m wide, its lit west face 4 m). */
export const T5_SW = 5.1, T5_D = 7.0;
/** The A4 tower: its corner cut by a face T4_CUT along each side from A4 (panorama 72: from the road west of it a
 * face of narrow windows square to the view, its top 30.8 and 30.6 degrees up at its two ends, between the lower
 * north-west wing and the main front, which carries the name; the outline's corner is square), and along the main
 * front as deep as the west wing. */
export const T4_CUT = 4.25;

const w3 = W[3], w4 = W[4], w5 = W[5], w10 = W[10];
/** The points where the passage's sides cross the south face (S) and the court face (N). */
export const S_W = at(A5, w5, onX(w5, PW)), S_E = at(A5, w5, onX(w5, PE));
export const N_W = at(A10, w10, onX(w10, PW)), N_E = at(A10, w10, onX(w10, PE));
/** The A5 tower's plan. */
const T5W = at(A5, w4, -T5_SW), K1 = at(S_W, w5, 0, -T5_D), K2 = meet(K1, w5.t, T5W, w4.n);
export const TOWER5 = [T5W, A5, S_W, K1, K2];
/** The A4 tower's plan: the cut corner C1 C2, the main front to T4B, where the court face's line A1 A2 meets it. */
const C1 = at(A4, w3, -T4_CUT), C2 = at(A4, w4, T4_CUT), T4B = meet(A4, w4.t, A1, W[1].t), K4 = meet(C1, w4.t, T4B, w3.t);
export const TOWER4 = [C1, C2, T4B, K4];
/** How far T4B stands along the main front from A4. */
export const S4A = Math.hypot(T4B[0] - A4[0], T4B[1] - A4[1]);
/** The four-storey wings: the west wing and its turn to the south-east, from the passage round to the towers. */
export const WING = [N_W, A0, A1, A2, A3, C1, K4, T4B, T5W, K2, K1];
/** The south wing east of the passage, to the east wing; E1 where the court face's line meets the east face. */
export const E1 = meet(A10, w5.t, A6, W[6].t);
export const SOUTH = [S_E, A6, E1, A10, N_E];
/** The two-storey east wing. */
export const EAST = [E1, A7, A8, A9, A10];

/** A closed plan with each side moved inward by its own distance (d[k] for the side from point k to k + 1). */
export function insetBy(plan, d) {
  const n = plan.length;
  const line = (k) => {
    const p = plan[k], q = plan[(k + 1) % n], f = frameOf(p, q);
    return { p: [p[0] - f.n[0] * d[k], p[1] - f.n[1] * d[k]], t: f.t };
  };
  return plan.map((_, k) => {
    const a = line((k + n - 1) % n), b = line(k);
    const den = a.t[0] * b.t[1] - a.t[1] * b.t[0];
    if (Math.abs(den) < 1e-9) return b.p;
    const s = ((b.p[0] - a.p[0]) * b.t[1] - (b.p[1] - a.p[1]) * b.t[0]) / den;
    return [a.p[0] + a.t[0] * s, a.p[1] + a.t[1] * s];
  });
}

// ---- the walls ----------------------------------------------------------------------------------------------
/** The brick skin's depth behind the outline; the cores stand CORE behind it. */
export const BACK = -1.3, CORE = 1.25;
/** The wings' windows go in pairs (panorama 7, the court face A0 to A1: two pairs, read as parts of a storey: an
 * opening 0.79 of a storey wide, 0.15 between the two of a pair, 0.33 between pairs): each opening WIN wide, the two
 * of a pair PIER apart, the pairs MODULE apart. In the upper storeys each is a shallow loggia: a red panel RED wide on
 * its outer side (left in the left one of a pair), glass in dark frames, a white perforated rail across its front to
 * RAIL, a dark grey hood over its head. The ground storey's windows have the red panel and no rail. */
export const WIN = 2.85, PIER = 0.55, MODULE = 7.45, RED = 0.9;
/** From a storey's floor: an upper opening from SILL to HEAD (panorama 7: 0.76 of a storey, the brick between rows
 * 0.24); a ground-storey window from G_SILL to G_HEAD. */
export const SILL = 0.25, HEAD = 3.0, RAIL = 1.15, G_SILL = 0.6, G_HEAD = 3.4;
/** The portal on the main front (panorama 55, 外国语学院 in gold on its band): pale grey stone through the two lower
 * storeys, centred between the towers, `out` proud of the brick, two broad piers, a glazed wall in a grid of dark
 * frames to `glass`, the band to `top`, a thin cornice to `cornice` under the second floor's loggias; a landing and
 * a few steps before it (panorama 55: two or three steps and a ramp). */
export const PORTAL = { w: 12.2, out: 1.5, pier: 2.0, glass: 5.8, top: 7.45, cornice: 7.62, landing: 3.0 };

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

/** The centres of the pairs of windows along a wall from s0 to s1, MODULE apart: as many as fit with `margin` of brick
 * beyond the outer windows, the group centred, or through `anchor` when given. */
export function pairs(s0, s1, { anchor = null, margin = 1.0 } = {}) {
  const half = PIER / 2 + WIN, lo = s0 + margin + half, hi = s1 - margin - half;
  if (hi < lo) return [];
  const k = Math.floor((hi - lo) / MODULE + 1e-6) + 1;
  const a = anchor ?? (lo + hi) / 2 - ((k - 1) * MODULE) / 2;
  const out = [];
  for (let c = a - Math.floor((a - lo) / MODULE + 1e-6) * MODULE; c <= hi + 1e-6; c += MODULE) out.push(c);
  return out;
}
