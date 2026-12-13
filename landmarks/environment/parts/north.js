// The north face, on the road: two wings in wide frames with red brick screens, and between them the centre
// over the passage, with a pergola on top (panorama 10). The frame west of s 40 is not seen: it repeats the others.
import { Boxes } from "../../kit/plan.js";
import { FOOT, L, ROOF, PAR, PASS, wallN, wallS, wallW, wallE } from "./common.js";
import { put, base, punched, plain, slits, framed, columns, cap } from "./walls.js";

const END = 139.9;

export function north(b) {
  const B = new Boxes(), w = wallN(0, 0, END), X = (s) => END - s;
  // a wing: a frame four storeys high over a storey on columns (red brick behind them), over the grey base
  // (panorama 10: four rows of windows in the red frame, as on the south face)
  const wing = (s0, s1, screens) => {
    const x0 = X(s1), x1 = X(s0);
    base(B, w, x0, x1, { y0: L[0], y1: L[1] });
    put(B, w, "stoneWarm", x0, x1, -0.3, 1.2, L[1] - 0.35, L[1]);                 // the ledge the columns stand on
    punched(B, w, x0, x1, L[1], L[2] - 0.4, { m: "brick", win: 2.2, face: -0.03 });
    framed(B, w, x0, x1, L[2], ROOF, 4, { screens });
    columns(B, w, [x0 + 0.35, x0 + (x1 - x0) / 3, x0 + 2 * (x1 - x0) / 3, x1 - 0.35], L[1], L[2] - 0.5);
  };
  // the north-west corner: a plain wall with slits
  base(B, w, X(12), X(0), { windows: false });
  slits(B, w, X(12), X(0), L[1], ROOF, 5);
  cap(B, w, X(12), X(0));
  wing(12, 40, 7);
  base(B, w, X(43), X(40), { windows: false });
  plain(B, w, X(43), X(40), L[1], PAR);
  wing(43, 71, 7);
  // the two grey bays beside the centre: two windows a storey, each with a mesh balcony front
  for (const [s0, s1] of [[71, PASS[0]], [PASS[1], 100]]) {
    const x0 = X(s1), x1 = X(s0);
    base(B, w, x0, x1, { y0: L[0], y1: L[1] });
    punched(B, w, x0, x1, L[1], L[2], { m: "brickTaupe", win: 1.9, sill: 1.1, head: 0.7, face: -0.05, bars: false });
    punched(B, w, x0, x1, L[2], ROOF, { m: "renderGrey", rows: 4, bay: 3.5, win: 2.2, face: -0.03 });
    cap(B, w, x0, x1, "renderGrey", PAR - 0.4, -0.03);
    for (let r = 2; r < 6; r++) for (const c of [0.25, 0.75]) put(B, w, "screenGrey", x0 + c * (x1 - x0) - 1.25, x0 + c * (x1 - x0) + 1.25, 0, 0.3, L[r] + 0.1, L[r] + 1.05);
  }
  // the centre over the passage: a storey of windows, then a frame two storeys high with mesh balcony
  // fronts, then the pergola: the frame goes on up, open, with beams across its top
  const x0 = X(PASS[1]), x1 = X(PASS[0]);
  put(B, w, "brickTaupe", x0, x1, -0.62, -0.05, FOOT, 0);
  punched(B, w, x0, x1, L[2], L[3] - 0.4, { m: "renderGrey", bay: 2.5, win: 1.7, face: -0.03 });
  framed(B, w, x0, x1, L[3], L[5], 2, { top: 0.3, red: null, wall: "renderGrey", fronts: "screenGrey", out: 1.4 });
  punched(B, w, x0 + 0.7, x1 - 0.7, L[3], L[5], { m: "renderGrey", rows: 2, bay: 2.3, win: 1.7, face: -0.03, bars: false });
  for (const x of [x0, x1 - 0.7]) put(B, w, "stoneWarm", x, x + 0.7, -4.5, 1.4, L[5] - 0.5, PAR + 0.6);
  put(B, w, "stoneWarm", x0, x1, 0.8, 1.4, PAR - 0.3, PAR + 0.6);
  put(B, w, "stoneWarm", x0, x1, -4.5, -3.9, PAR - 0.3, PAR + 0.6);
  for (let k = 1; k < 9; k++) put(B, w, "stoneWarm", x0 + k * (x1 - x0) / 9 - 0.15, x0 + k * (x1 - x0) / 9 + 0.15, -4.5, 1.4, PAR - 0.1, PAR + 0.5);
  plain(B, wallN(4.5, PASS[0], PASS[1]), 0, 15, L[5], PAR, "renderGrey");       // the wall behind the pergola
  wing(100, 130, 7);
  // the passage's mouth on the middle court, and the dark base beside it
  const c = wallS(20, 68.8, 103);
  base(B, c, 0, PASS[0] - 68.8, { windows: false });
  base(B, c, PASS[1] - 68.8, c.l, { windows: false });
  put(B, c, "brickTaupe", PASS[0] - 68.8, PASS[1] - 68.8, -0.62, -0.05, FOOT, 0);
  B.flush(b);
}
