// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated (docs/CONTRACT.md), so every number here marked
// "estimated" is that. The references: Commons 228 (zhanyoun, 2006), the tower from about 280 m north-north-west, in
// front of 北大楼 across its lawn: the north face nearly square on (about 8 degrees off) and a sliver of the west
// face, from about the 7th storey up; Commons 106 (Adam Schorsch, 2006), from Hankou Road at the south gate: some
// middle storeys of the west face's middle block; Commons 193 (2012): the west face's upper middle behind the
// library's roof, through branches. Words: the university's building office (jjc.nju.edu.cn, 2024: 27 storeys over
// the ground, two under it, no podium; storey heights 4.5 m, 3.9 m for storeys 2 to 4, 3.6 m for the rest) and its
// newspaper (xiaobao.nju.edu.cn, 2003: 28 storeys, 113.6 m high, 33,000 m², finished in July 2003).
import { Boxes, frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-88778614), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16631, -7024.4];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 蒙民伟楼 (WAY-88778614); the map's block is 113.6 m high (osm-height: the newspaper's height, 2003)
  "WAY-88778614": { outer: [[-21.3, -15.2], [-16.9, 16.4], [-9.3, 15.3], [-8.4, 21.6], [13.9, 18.6], [13.0, 12.3], [20.9, 11.2], [16.5, -20.4]], holes: [], mapHeight: 113.6 },
};
export const OUT = RINGS["WAY-88778614"].outer;

// ---- the building's own frame ------------------------------------------------------------------------------
/** The outline is a rectangle 38.2 m east to west and 31.9 m north to south, with a part 22.5 m wide standing 6.35 m
 * out of the middle of its south side; its sides are square within 0.1 m, turned 7.83 degrees from x (the mean of
 * its four east-west sides, weighted by length). Everything is drawn in its frame: `a` along the north side
 * (east), `b` square to it (south), about the rectangle's middle O. In it the corners fall within 0.1 m of
 * a = ±19.1, b = ±15.95, and the south part's of a = ±11.25, b = 22.3. */
const ANG = (-7.833 * Math.PI) / 180;
export const FRAME = { t: [Math.cos(ANG), Math.sin(ANG)], n: [-Math.sin(ANG), Math.cos(ANG)] };
export const O = [0.05 * FRAME.t[0] - 2.01 * FRAME.n[0], 0.05 * FRAME.t[1] - 2.01 * FRAME.n[1]];
export const A = 19.1, B = 15.95, SOUTH = { half: 11.25, out: 22.3 };
/** A point of the building's frame in the model's (x, z). */
export const xz = (a, b) => [O[0] + a * FRAME.t[0] + b * FRAME.n[0], O[1] + a * FRAME.t[1] + b * FRAME.n[1]];
/** A box in the building's frame: a0 to a1 east, b0 to b1 south, y0 to y1. */
export const box = (x, m, a0, a1, b0, b1, y0, y1) => {
  if (a1 > a0 && b1 > b0 && y1 > y0) x.add(m, O, FRAME, a0, a1, b0, b1, y0, y1);
};
export { Boxes, frameOf };

// ---- the plan of the tower (estimated) --------------------------------------------------------------------
/**
 * Read in 228 on the north face (253 px from end to end there, 38.2 m): a pale block at each end (16 and 26 px), a
 * strip of dark glass set back (23 and 28 px), a broad pale middle block (160 px). Taken as even: CORNER 3.6 m,
 * the glass strips 4.25 m, the middle block 22.5 m, as wide as the outline's south part. Over the end blocks and
 * the middle block (their tops at one height, 228) a narrower shaft of glass goes on up, 207 px wide in 228 (30.9 m):
 * it is the glass strips' back wall carried up, so the strips stand back by about (38.2 - 30.9) / 2 = 3.6 m; R is
 * taken a little less, 3.3 m, so that the end blocks hold on to the shaft. The other three faces are drawn by the
 * same rule: the west face's middle block shows in 106 and 193 between strips of glass; the south face's middle
 * block stands out to the outline's south part. No reference shows the east and south faces.
 */
export const CORNER = 3.6, R = 3.3, MIDW = { ns: 22.5, ew: 31.9 - 2 * (3.6 + 4.25) };
/** The glass shaft: the outline moved in by R. */
export const CORE = { a: A - R, b: B - R };

/**
 * The faces, each with a map from its own (u along it, left to right seen from outside; d out of it) to the
 * building's frame (a, b). `len` is the outline's side; `mid` the middle block's width; `front` how far the middle
 * block's face stands out of the outline's side (the south part: 6.35 m).
 */
export const FACES = {
  north: { len: 2 * A, mid: MIDW.ns, front: 0, ab: (u, d) => [A - u, -B - d] },
  south: { len: 2 * A, mid: MIDW.ns, front: SOUTH.out - B, ab: (u, d) => [-A + u, B + d] },
  east: { len: 2 * B, mid: MIDW.ew, front: 0, ab: (u, d) => [A + d, B - u] },
  west: { len: 2 * B, mid: MIDW.ew, front: 0, ab: (u, d) => [-A - d, -B + u] },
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
/** A slanting bar on a face, from (u0, y0) to (u1, y1), w wide, d0 to d1 out of it (the crown's diamonds). */
export function fbar(x, face, m, u0, y0, u1, y1, w, d0, d1) {
  const l = Math.hypot(u1 - u0, y1 - y0), su = (-(y1 - y0) / l) * (w / 2), sy = ((u1 - u0) / l) * (w / 2);
  const at = (u, y, d) => { const [a, b] = face.ab(u, d); return [a, y, b]; };
  solid(x, m, [
    at(u0 - su, y0 - sy, d0), at(u1 - su, y1 - sy, d0), at(u1 + su, y1 + sy, d0), at(u0 + su, y0 + sy, d0),
    at(u0 - su, y0 - sy, d1), at(u1 - su, y1 - sy, d1), at(u1 + su, y1 + sy, d1), at(u0 + su, y0 + sy, d1),
  ]);
}

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here: the map's ground (SRTM, about 30 m between its points) is coarse. `pack.py ground`
 * at the door (2.75, 20.1), 18.8 m above sea level: the ground under the outline's points A0 to A7 is +1.1, +0.2,
 * -0.1, 0.0, -0.1, -0.4, -0.6, -1.5 m against the door's; FOOT as it prints. */
export const FOOT = -2.5;
/**
 * The floors, by the building office's storey heights (2024): the ground storey 4.5 m, storeys 2 to 4 3.9 m, the
 * rest 3.6 m; 27 storeys, so the 27th's roof at 99.0 m. FL[k] is the floor of storey k + 1; FL[27] the roof.
 * 228 agrees: its window rows are 24.7 px apart (3.6 m at 0.146 m a pixel, the north face's width read the same
 * way), and from the main roof's eaves to the top of the white dome on the plant room is 95 px, 13.9 m, which with
 * the newspaper's 113.6 m puts the eaves at 99.7 m. The trees hide everything under about the 7th storey in 228.
 */
export const FL = [0, 4.5, 8.4, 12.3];
for (let k = 4; k <= 27; k++) FL.push(12.3 + 3.9 + (k - 4) * 3.6);
/** In 228, from the eaves (99.0 m) at 0.146 m a pixel: the tops of the end blocks and the middle block at 86.4 to
 * 87.9 m: BLOCK_TOP 87.2 m, a little under the 25th storey's floor (88.2 m); the glass shaft over them, the 25th
 * storey, with four pale piers on the north face, to a cornice at 92.4 to 93.9 m (CORNICE); over it the crown, the
 * 26th and 27th storeys, its lattice screens 94.6 to 98.0 m (CROWN), and the eaves. The middle block's top three
 * storeys of windows (21 to 23, 74.2 to 83.4 m in 228) are one tall glazed opening a column; over them a band of
 * blue-green glass sloping out (83.4 to 86.6 m); in the 24th storey a small square window high in each of the
 * block's end piers. */
export const BLOCK_TOP = 87.2;
export const TALL = { k0: 20, k1: 23, top: 83.5, slope: [83.5, 86.6] };
export const CORNICE = [92.7, 93.8];
export const CROWN = { y0: 93.8, y1: FL[27], screen: [94.6, 98.2], pier: 1.3, bay: 6.8 };
/** The eaves' slab and the hipped roof over it. In 228 the roof's slope rises 59 px over the eaves (0.146 m a pixel,
 * looking up at about 18 degrees: 8.6 m seen upright) to a flat top 15 to 17 m wide on the north face, and the plant
 * room on that 20 px (2.9 m), about 16 m wide; a white dome stands on the plant room (not drawn: it is equipment,
 * as are the aerials). With the slopes even in plan (8.3 m in from the roof's foot on every side) the roof must
 * rise about 11 m to look 8.6 m high from there; the plant room's parapet then stands at 113.6 m, the newspaper's
 * height, taken to be to the plant room's top. The flat top is 16.6 m by 10.3 m. Two bands of glass panels lie
 * across the north slope (228): one a quarter of the way up, nearly the slope's whole width there, and one about
 * halfway up, about 16 m wide; the south slope's are drawn by the same rule. */
export const EAVES = { y0: FL[27], y1: FL[27] + 0.8, over: 1.0 };
export const ROOF = { y0: EAVES.y1, y1: 110.8, topA: 8.3, plant: { a: 8.0, b: 3.6, y1: 113.2 }, bands: [{ half: 12.8, y: [102.2, 103.3] }, { half: 7.8, y: [104.2, 105.8] }] };

// ---- the walls (228: the north face; 106: the west face's middle block) --------------------------------------
/** In a storey from floor f: the window from f + SILL to the next floor less HEAD (228: windows about 2.0 m high in
 * the 3.6 m storeys); a grey band under each row of windows, from the sill down BAND (106). */
export const SILL = 1.0, HEAD = 0.65, BAND = 0.55;
/** The middle block's windows, about its middle (228, north face, at 0.146 m a pixel): a small window 3.0 m wide
 * each side of a wide one 6.2 m wide, 1.2 m of wall between; the block's ends plain (3.95 m on the 22.5 m block).
 * The east and west faces' 16.2 m blocks by the same rule (106, the west face's block nearly square on, read by
 * its width taken as 16.2 m: a small window 1.4 m wide each side of a wide one 5.4 m wide, 0.9 m between, plain ends
 * about 3.1 m). [u0, u1] about the middle. */
export const WINDOWS = {
  ns: [[-7.3, -4.3], [-3.1, 3.1], [4.3, 7.3]],
  ew: [[-5.0, -3.6], [-2.7, 2.7], [3.6, 5.0]],
};
/** Depths out of a wall's face (negative: in): the walls 0.4 m thick before the solid behind; the glass and the
 * windows' white bars set in. */
export const D = { wall: -0.4, glass: [-0.27, -0.22], bar: [-0.24, -0.16], band: [-0.03, 0.04] };
