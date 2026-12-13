// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that. No photo sphere stands within 250 m. The references are four Commons
// photographs by Ralfno7 (2014), all looking up from close by: 158 and 160 the south face, 161 the south face and
// the east end from the south-east, 163 the east face from about 50 m east (the door at its foot). The name
// 逸夫管理科学楼 is written in gold, top to bottom, on the plain wall at the east end of the south face (158, 160, 161).
import { Boxes, frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88779104), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-17052.9, -6640.3];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 逸夫管理科学楼 (WAY-88779104); the map's block is 10 m high (estimated, not measured)
  "WAY-88779104": { outer: [[22.3, -12.9], [-23.0, -11.6], [-22.2, 12.9], [23.0, 11.6]], holes: [], mapHeight: 10 },
};
export const OUT = RINGS["WAY-88779104"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
/** The outline is a rectangle within 0.1 m: 45.2 m along its south side (A2 to A3), 24.5 m deep, turned 1.65
 * degrees from x. Everything is drawn in its frame: `a` along the south side (east), `b` square to it (south),
 * about the corners' mean point O. */
export const O = [0.025, 0];
export const FRAME = frameOf(OUT[2], OUT[3]);
/** The rectangle in (a, b): the four corners fall within 0.1 m of it (A0 22.64, -12.25; A1 -22.68, -12.26; A2 -22.59,
 * 12.26; A3 22.63, 12.26). */
export const A = 22.6, B = 12.25;
/** A point of the building's frame in the model's (x, z). */
export const xz = (a, b) => [O[0] + a * FRAME.t[0] + b * FRAME.n[0], O[1] + a * FRAME.t[1] + b * FRAME.n[1]];
/** A box in the building's frame: a0 to a1 east, b0 to b1 south, y0 to y1. */
export const box = (x, m, a0, a1, b0, b1, y0, y1) => {
  if (a1 > a0 && b1 > b0 && y1 > y0) x.add(m, O, FRAME, a0, a1, b0, b1, y0, y1);
};
export { Boxes };

// ---- the masses (estimated) ----------------------------------------------------------------------------------
/** A base of three storeys in granite fills the outline (163: the grey granite runs the east face's whole width
 * at the foot, three storeys high). Over it the white tower is narrower: in 163 the granite stands out beyond the
 * tower's white walls on the left (south) by 90 px, on the right (north) by 9 px, where the base is 398 px wide;
 * with the base as deep as the outline (24.5 m) that is 5.5 m and 0.6 m. The tower is then 18.4 m deep; three
 * storeys of the base's 1110 m² and seventeen of the tower's 830 m² make 17,700 m², against the 17,476 m² the
 * Chinese Wikipedia gives (逸夫楼, list of buildings; built 1999 to 2001). The tower runs the outline's whole length
 * (in 163 its east face stands in the base's). */
export const TOWER = { a0: -A, a1: A, b0: -B + 0.6, b1: B - 5.5 };
/** The tower's middle, square to its long faces (the east face's window column and door stand on it, 163). */
export const MID = (TOWER.b0 + TOWER.b1) / 2;
/** At the east end the stair and lift core rises three storeys over the roof (163: the east face's middle part,
 * 127 px of the 243 px between the shoulders, goes on up; 161: it rises over the name wall's top). Between it and
 * the long faces the ends of the tower stop at the roof, 4.4 m deep each. Its depth from the east face is not seen:
 * as wide as the name wall, the plain end of the south face (6.6 m). */
export const CORE = { a0: A - 6.6, a1: A, b0: MID - 4.8, b1: MID + 4.8 };

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. `pack.py ground`
 * at the door (22.5, -3.1), 20.0 m above sea level: the map's ground under the corners A0 to A3 is -0.4, -2.1, -4.2,
 * +0.3 m against the door's; FOOT as it prints. */
export const FOOT = -5.0;
/**
 * The floors. Storeys are counted on the east face's middle window column (163): the door's storey, two more in
 * the granite, nineteen in white over them, 22 in all, the top three only in the core; then a glazed top. The
 * library's list of branch libraries puts one on the 21st floor (lib.nju.edu.cn, 院系分馆). Storey heights: a
 * teaching and office tower's, 4.2 m, a ground storey of 5.4 m and the base's upper two of 4.5 m. 163 checks
 * them: its camera (Sony RX100) at the pitch its verticals give and the base's width taken as the outline's puts
 * the window rows 4.2 to 4.6 m apart and the core's top over 95 m; the granite's top 14 to 17 m.
 * FL[k] is the floor of storey k + 1; FL[3] the tower's first floor over the base; FL[19] the main roof.
 */
export const FL = [0, 5.4, 9.9];
for (let k = 3; k <= 22; k++) FL.push(14.4 + (k - 3) * 4.2);
export const BASE_TOP = FL[3];
/** The main roof, the top of storey 19, and its parapet. 163: the tops of the east face's sides (the long faces'
 * plain ends) stand at the 19th storey's window head in the middle column, three storeys and the glazed top under
 * the core's top; 160 and 161 show the top storey's row of windows under the crown. */
export const ROOF = FL[19], PARAPET = ROOF + 1.2;
/** The core: three storeys over the roof (163), its parapet, and the glazed top over it (163: a storey's height and
 * a half of glass in dark frames, its upper edge flared). */
export const CORE_ROOF = FL[22], CORE_PARAPET = CORE_ROOF + 0.6, LANTERN = [CORE_ROOF + 0.6, CORE_ROOF + 6.0], LANTERN_RIM = 0.7;
/** The dark crown over the south face's middle (158, 160, 161): a box of dark grey panels in a grid, about a storey
 * and a third high in 160, standing out over the top storey's head so that its underside shows from below (158),
 * its faces leaning out a little (161). Along the face from u 12.2 to 30.8 m (160, by scale from the face's 45.2 m).
 * `out`: how far its foot stands out of the face; `lean`: how much further its top. The north face is drawn alike. */
export const CROWN = { u0: 12.2, u1: 30.8, y0: ROOF - 0.2, y1: ROOF + 5.4, out: 0.7, lean: 0.35, panel: 1.43, rows: 4 };
/** The small dark caps over the loggia columns near the long faces' ends (160: lower and smaller than the crown,
 * over the loggias at both ends). */
export const CAP = { y1: ROOF + 3.4, deep: 4.2 };

// ---- the walls (158, 160, 161: the south face) -----------------------------------------------------------------
/** Depths out of a face (negative: in). The piers' and plain walls' face is 0; the walls between the windows stand
 * back to WALL; the glass further in; the solid behind everything at CORE_IN (deep enough for the loggias). */
export const D = { wall: -0.25, glass: [-0.7, -0.45], frame: [-0.47, -0.39], back: -2.25, coreIn: -2.2, loggia: -2.0 };
/** In a tower storey from floor f: the window from f + SILL to the next floor less HEAD (160: windows about half
 * the storey's height, under a deep spandrel). */
export const SILL = 0.9, HEAD = 0.8;
/**
 * The south face from its west end (u = 0) to its east end (45.2 m), read in 160, which looks square at it (its
 * window rows and the crown's edges level): broad white piers 1.0 m wide; bays of 3.0 m between them, each with two
 * windows; at the west end a plain strip and a column of loggias; two bays; the middle strip of wide glazed windows
 * between dark louvres; three bays; a column of loggias; the plain name wall (6.6 m) at the east end. The north face
 * follows the same rule (no reference shows it).
 */
export const LONG = [
  ["plain", 0, 1.3], ["loggia", 1.3, 4.7], ["pier", 4.7, 5.7], ["bay", 5.7, 8.7], ["pier", 8.7, 9.7], ["bay", 9.7, 12.7],
  ["pier", 12.7, 13.7], ["louvre", 13.7, 15.0], ["glazed", 15.0, 19.9], ["louvre", 19.9, 21.2], ["pier", 21.2, 22.2],
  ["bay", 22.2, 25.2], ["pier", 25.2, 26.2], ["bay", 26.2, 29.2], ["pier", 29.2, 30.2], ["bay", 30.2, 33.2],
  ["pier", 33.2, 34.2], ["loggia", 34.2, 37.6], ["plain", 37.6, 2 * A],
];
/** The two windows of a bay of 3.0 m: jambs JAMB wide, a strip MULL wide between them. */
export const JAMB = 0.15, MULL = 0.25;
/** The east and west faces from the north (u = 0) to the south (18.4 m), as 163 shows the east face: plain white,
 * a column of windows WIN wide on the middle, a narrow window SLIT wide in each storey near each edge of the core. */
export const END = { win: 2.0, slit: 0.4, slitAt: [3.6, 14.8] };

/**
 * The faces, each with a map from its own (u along it, d out of it) to the building's frame (a, b). u runs west to
 * east on the long faces and north to south on the end faces.
 */
const T0 = TOWER;
export const FACES = {
  south: { len: 2 * A, ab: (u, d) => [-A + u, T0.b1 + d] },
  north: { len: 2 * A, ab: (u, d) => [-A + u, T0.b0 - d] },
  east: { len: T0.b1 - T0.b0, ab: (u, d) => [A + d, T0.b0 + u] },
  west: { len: T0.b1 - T0.b0, ab: (u, d) => [-A - d, T0.b0 + u] },
};
/** A box on a face: u0 to u1 along it, d0 to d1 out of it, y0 to y1. */
export function fbox(x, face, m, u0, u1, d0, d1, y0, y1) {
  const [a0, b0] = face.ab(u0, d0), [a1, b1] = face.ab(u1, d1);
  box(x, m, Math.min(a0, a1), Math.max(a0, a1), Math.min(b0, b1), Math.max(b0, b1), y0, y1);
}

/** A solid of eight corners in the building's frame, [a, y, b], bottom four then top four, each four going round
 * the same way: six faces, each turned to face out of the solid. */
export function solid(x, m, pts) {
  const P = pts.map(([a, y, b]) => { const [px, pz] = xz(a, b); return [px, y, pz]; });
  const c = [0, 1, 2].map((i) => P.reduce((s, p) => s + p[i], 0) / 8);
  const faces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  for (const f of faces) {
    let q = f.map((i) => P[i]);
    const u = q[1].map((v, i) => v - q[0][i]), w = q[2].map((v, i) => v - q[0][i]);
    const nrm = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const mid = [0, 1, 2].map((i) => (q[0][i] + q[2][i]) / 2 - c[i]);
    if (nrm[0] * mid[0] + nrm[1] * mid[1] + nrm[2] * mid[2] < 0) q = q.reverse();
    x.quad(m, ...q);
  }
}
