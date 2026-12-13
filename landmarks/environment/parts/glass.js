// The glass block over the mouth of the middle court (panorama 64, about 45 m south of it): three bands of glass,
// each wider and further forward than the one below, over a canopy, a storey on the bridge and an open way on
// columns. The bands' places come from angles read in panorama 64 (BANDS below; docs/CONTRACT.md). Its back and how
// deep it goes into the court no reference shows: it is drawn to d 40, glass all round.
import { Boxes } from "../../kit/plan.js";
import { FOOT, L, ROOF, PAR, AX, wallS, wallN, wallW, wallE } from "./common.js";
import { put, punched, plain, curtain } from "./walls.js";

const BACKD = 40;                       // the block's back (not seen)
// each band: s from, s to, its face's d, its foot (y)
const BANDS = [[76.4, 95.4, 52.2, 9.6], [71.9, 99.9, 54.2, 14.3], [68.9, 102.9, 56.2, 19.0]];

export function glass(b) {
  const B = new Boxes();
  // the storey behind the bridge: a pale wall with a row of windows, a floor under it, columns under that
  const [a0, a1] = [BANDS[0][0], BANDS[0][1]];
  const f = wallS(51.6, a0, a1);
  punched(B, f, 0, f.l, L[1], L[2], { bay: 3.2, win: 2.4, sill: 0.9, head: 0.5 });
  for (const w of [wallW(a0, BACKD, 51.6), wallE(a1, BACKD, 51.6), wallN(BACKD, a0, a1)]) plain(B, w, 0, w.l, L[1], L[2]);
  put(B, AX, "glass", a0 + 0.7, a1 - 0.7, BACKD + 0.7, 51.6 - 0.7, L[1], L[2]);
  put(B, AX, "stoneWarm", a0 - 0.1, a1 + 0.1, BACKD - 0.1, 51.7, L[1] - 0.55, L[1] + 0.03);
  for (const s of [a0 + 0.6, (a0 + a1) / 2, a1 - 0.6]) for (const d of [BACKD + 0.6, 50.9]) put(B, AX, "stoneWarm", s - 0.3, s + 0.3, d - 0.3, d + 0.3, FOOT, L[1] - 0.5);
  // the canopy over the bridge: a pale slab with a deep fascia
  put(B, AX, "stoneWarm", a0 - 0.5, a1 + 0.5, BACKD - 0.2, 56.4, L[2] + 0.5, BANDS[0][3]);
  // the three bands: glass on every side, a pale soffit under each, a pale band at each floor
  for (const [s0, s1, dF, y0] of BANDS) {
    put(B, AX, "claddingPale", s0, s1, BACKD, dF, y0 - 0.35, y0 + 0.02);
    put(B, AX, "glass", s0 + 0.7, s1 - 0.7, BACKD + 0.7, dF - 0.7, y0, ROOF);
    const rows = Math.max(1, Math.round((ROOF - y0) / 4.7));
    curtain(B, wallS(dF, s0, s1), 0, s1 - s0, y0, ROOF, rows, { g: "glassPale", bay: 1.5, band: 0.35 });
    curtain(B, wallW(s0, BACKD, dF), 0, dF - BACKD, y0, ROOF, rows, { g: "glassPale", bay: 1.5, band: 0.35 });
    curtain(B, wallE(s1, BACKD, dF), 0, dF - BACKD, y0, ROOF, rows, { g: "glassPale", bay: 1.5, band: 0.35 });
    curtain(B, wallN(BACKD, s0, s1), 0, s1 - s0, y0, ROOF, rows, { g: "glassPale", bay: 1.5, band: 0.35 });
  }
  // the top: a pale fascia round the top band (the school's name stands on it; no words are drawn) and a roof
  const [t0, t1, tF] = BANDS[2];
  for (const [p0, p1, q0, q1] of [[t0, t1, tF - 0.6, tF + 0.08], [t0, t1, BACKD - 0.05, BACKD + 0.6], [t0, t0 + 0.6, BACKD, tF], [t1 - 0.6, t1, BACKD, tF]]) put(B, AX, "stoneWarm", p0, p1, q0, q1, ROOF - 0.2, PAR);
  put(B, AX, "roofGrey", t0 + 0.3, t1 - 0.3, BACKD + 0.3, tF - 0.3, ROOF, ROOF + 0.15);
  B.flush(b);
}
