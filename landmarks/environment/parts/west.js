// The west block round its court: the south face's three framed bays (panorama 64), the west face with the
// glass tower (panorama 37), the block's east face, and the court's own walls, which no reference shows.
import { Boxes } from "../../kit/plan.js";
import { FOOT, L, ROOF, PAR, NW_TOP, AX, wallN, wallS, wallW, wallE } from "./common.js";
import { put, base, punched, plain, slits, curtain, framed, columns, cap } from "./walls.js";

// the glass tower's plan: s 0 to 9, d 11.4 to 24
const T = { s: 9, d0: 11.4, d1: 24 };

export function west(b) {
  const B = new Boxes();
  // an ordinary wall where no reference shows one: a dark base and five storeys of windows
  const ordinary = (w, x0, x1) => {
    base(B, w, x0, x1);
    punched(B, w, x0, x1, L[1], ROOF, { rows: 5 });
    cap(B, w, x0, x1);
  };

  // the south face: three bays, each a frame four storeys high over a storey on columns over the dark base
  const s = wallS(70.8, 0, 68.8);
  for (const [x0, x1] of [[0, 19.5], [24.65, 44.15], [49.3, 68.8]]) {
    base(B, s, x0, x1);
    punched(B, s, x0, x1, L[1], L[2] - 0.4, { m: "renderGrey", win: 2.2, face: -0.03 });
    framed(B, s, x0, x1, L[2], ROOF, 4, { screens: 5 });
    columns(B, s, [x0 + 0.35, x0 + 6.5, x0 + 13, x1 - 0.35], FOOT, L[2] - 0.5);
  }
  // between the bays: grey walls with red balcony fronts
  for (const [x0, x1] of [[19.5, 24.65], [44.15, 49.3]]) {
    base(B, s, x0, x1, { bay: 2.6 });
    punched(B, s, x0, x1, L[1], ROOF, { m: "renderGrey", rows: 5, bay: 2.6, win: 1.6, face: -0.03 });
    cap(B, s, x0, x1, "renderGrey", PAR - 0.4, -0.03);
    for (let r = 2; r < 6; r++) put(B, s, "brick", x0 + 0.3, x1 - 0.3, 0, 0.9, L[r] - 0.15, L[r] + 1.0);
  }

  // the west face: slits at the north end, a recess with balconies, the glass tower, then an ordinary wall
  const w = wallW(0, 0, 70.8);
  base(B, w, 0, 9.6, { windows: false });
  slits(B, w, 0, 9.6, L[1], ROOF, 5);
  cap(B, w, 0, 9.6);
  base(B, w, 9.6, T.d0, { windows: false });
  for (let r = 1; r < 6; r++) put(B, w, "stoneWarm", 9.6, T.d0, -0.62, -0.3, L[r] - 0.2, L[r] + 1.0);
  cap(B, w, 9.6, T.d0);
  plain(B, w, T.d0, T.d1, FOOT, L[1]);
  curtain(B, w, T.d0, T.d1, L[1], NW_TOP, 9, { face: 0 });
  ordinary(w, T.d1, 70.8);
  // the tower above the roof: glass on its other three sides, and a flat top
  curtain(B, wallN(T.d0, 0, T.s), 0, T.s, ROOF, NW_TOP, 4, { face: 0 });
  curtain(B, wallS(T.d1, 0, T.s), 0, T.s, ROOF, NW_TOP, 4, { face: 0 });
  curtain(B, wallE(T.s, T.d0, T.d1), 0, T.d1 - T.d0, ROOF, NW_TOP, 4, { face: 0 });
  put(B, AX, "roofGrey", 0.3, T.s - 0.3, T.d0 + 0.3, T.d1 - 0.3, NW_TOP - 0.6, NW_TOP - 0.3);

  // the east face: plain beside the south bay, then an ordinary wall on the middle court
  const e = wallE(68.8, 20, 70.8);
  base(B, e, 0, 18.8, { windows: false });
  plain(B, e, 0, 18.8, L[1], PAR);
  ordinary(e, 18.8, 50.8);

  // the court's walls (not seen)
  ordinary(wallS(23.8, 13.1, 55.2), 0, 42.1);
  ordinary(wallW(55.2, 23.8, 47.8), 0, 24);
  ordinary(wallN(47.8, 13.1, 55.2), 0, 42.1);
  ordinary(wallE(13.1, 23.8, 26.7), 0, 2.9);
  ordinary(wallE(13.1, 44.7, 47.8), 0, 3.1);
  ordinary(wallN(26.7, 13.1, 19.8), 0, 6.7);
  ordinary(wallE(19.8, 26.7, 44.7), 0, 18);
  ordinary(wallS(44.7, 13.1, 19.8), 0, 6.7);
  B.flush(b);
}
