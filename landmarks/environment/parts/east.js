// The east wing and the east bar: the pale grid with red panels (panoramas 38 and 69), the salmon south end of
// the wing (panorama 64), the north bar's face on the middle court and the bridge across the court's mouth
// (panorama 64). The glass block over the bridge is glass.js.
import { Boxes } from "../../kit/plan.js";
import { FOOT, L, ROOF, PAR, PORTAL, AX, wallN, wallS, wallW, wallE } from "./common.js";
import { put, base, punched, plain, slits, curtain, grid, framed, columns, cap } from "./walls.js";

export function east(b) {
  const B = new Boxes();

  // the east bar: the grid on its two long faces, glass round its north-east corner (a stair)
  const s = wallS(63.6, 120.3, 176);
  base(B, s, 0, s.l);
  grid(B, s, 0, s.l, L[1], ROOF, 5);
  cap(B, s, 0, s.l);
  const n = wallN(47.5, 116.1, 176);
  curtain(B, n, 0, 5, FOOT, PAR, 8, { g: "glass" });
  base(B, n, 5, n.l);
  grid(B, n, 5, n.l, L[1], ROOF, 5);
  cap(B, n, 5, n.l);
  const e = wallE(176, 47.5, 63.6);
  base(B, e, 0, 10.1, { windows: false });
  plain(B, e, 0, 10.1, L[1], PAR);
  curtain(B, e, 10.1, e.l, FOOT, PAR, 8, { g: "glass" });

  // the wing's south end: a salmon wall of three tall storeys in a pale frame, over a storey on columns
  const f = wallS(70.8, 103, 120.3), h = (ROOF - L[2]) / 3;
  base(B, f, 0, f.l);
  punched(B, f, 0, f.l, L[1], L[2] - 0.4, { m: "renderGrey", win: 2.2, face: -0.03 });
  framed(B, f, 0, f.l, L[2], ROOF, 3, { red: null, wall: "finBrown", out: 0.9, fin: 0.6 });
  punched(B, f, 0.6, f.l - 0.6, L[2], ROOF - 0.4, { m: "finBrown", rows: 3, bay: 4, win: 2.5, sill: 1.5, head: 1.0, face: 0.3, bars: false });
  for (let r = 0; r < 3; r++) {
    put(B, f, "stoneWarm", 0.6, f.l - 0.6, 0, 0.42, L[2] + r * h + 1.2, L[2] + r * h + 1.5);   // the sill band
    put(B, f, "claddingPale", 0.6, f.l - 0.6, -0.62, -0.4, L[2] + r * h + 3.0, L[2] + r * h + 3.1);
  }
  for (let k = 0; k < 4; k++) for (const o of [-0.62, 0, 0.62]) put(B, f, "claddingPale", 0.6 + (k + 0.5) * (f.l - 1.2) / 4 + o - 0.04, 0.6 + (k + 0.5) * (f.l - 1.2) / 4 + o + 0.04, -0.62, -0.38, L[2], ROOF - 0.4);
  columns(B, f, [0.35, f.l / 3, 2 * f.l / 3, f.l - 0.35], FOOT, L[2] - 0.5, { out: 0.85 });
  // its two sides, plain
  for (const w of [wallE(120.3, 63.6, 70.8), wallW(103, 52, 70.8)]) {
    base(B, w, 0, w.l, { windows: false });
    plain(B, w, 0, w.l, L[1], PAR);
  }
  // the wing's west face on the middle court (not seen): an ordinary wall
  const c = wallW(103, 20, 52);
  base(B, c, 0, c.l);
  punched(B, c, 0, c.l, L[1], ROOF, { rows: 5 });
  cap(B, c, 0, c.l);
  // the wing's east face over the entrance hall: dark glass
  const g = wallE(116.1, 21.8, 47.5);
  curtain(B, g, 0, g.l, PORTAL - 0.5, PAR, 2, { g: "glass", bay: 2.1 });

  // the north bar's face on the middle court (not seen, but for a glimpse under the bridge in panorama 64):
  // windows by the same rule as the court's other walls; the passage's mouth is x 9.2 to 24.2
  const m = wallS(20, 68.8, 103);
  punched(B, m, 0, 9.2, L[1], L[2], { bay: 3 });
  punched(B, m, 24.2, m.l, L[1], L[2], { bay: 3 });
  punched(B, m, 0, m.l, L[2], ROOF, { rows: 4 });
  cap(B, m, 0, m.l);

  // the bridge across the court's mouth, at the first floor, on columns
  put(B, AX, "stoneWarm", 68.8, 103, 52, 55.2, L[1] - 0.55, L[1]);
  for (const d of [52.05, 55.1]) {
    put(B, AX, "iron", 68.8, 103, d, d + 0.05, L[1] + 1.05, L[1] + 1.1);
    put(B, AX, "screenGrey", 68.8, 103, d + 0.01, d + 0.04, L[1] + 0.1, L[1] + 1.0);
  }
  for (const sx of [74, 80.5, 87, 93.5, 100]) for (const d of [52.3, 54.9]) put(B, AX, "stoneWarm", sx - 0.25, sx + 0.25, d - 0.25, d + 0.25, FOOT, L[1] - 0.5);
  B.flush(b);
}
