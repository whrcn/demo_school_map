// The main entrance, on the east plaza (panorama 38): the grand steps, the stone portal three storeys high
// and the dark glass wall of the hall behind it.
import { Boxes } from "../../kit/plan.js";
import { FOOT, L, PORTAL, STEPS, GLASS_IN as G, AX, at, wallE } from "./common.js";
import { put, base, curtain } from "./walls.js";

// the hall: s 116.1 to 133; the portal: s 133 to 139.9, d 21.8 to 42
const HALL = 133, FRONT = 139.9, D0 = 21.8, D1 = 42, D2 = 47.5;
const RISERS = 24, TREAD = 0.35, RISE = STEPS / RISERS, S0 = 141.5;

export function entrance(b) {
  const B = new Boxes();
  // the hall behind the glass
  put(B, AX, "glass", 116.1, HALL - G, D0, D2, FOOT, PORTAL);
  put(B, AX, "roofGrey", 116.1, HALL - 0.3, D0, D2, PORTAL, PORTAL + 0.12);
  const e = wallE(HALL, D0, D2);
  base(B, e, 0, e.l, { windows: false });
  curtain(B, e, 0, e.l, L[1], PORTAL, 3, { g: "glass", pale: "screenGrey", bay: 1.7, band: 0.25 });
  put(B, e, "renderGrey", 0, e.l, -0.35, 0.02, PORTAL - 0.3, PORTAL + 0.6);
  // the door's stone surround, in the middle of the portal
  const c = D2 - (D0 + D1) / 2;
  for (const x of [c - 3.3, c + 2.8]) put(B, e, "renderGrey", x, x + 0.5, -0.1, 0.9, L[1], L[1] + 3.4);
  put(B, e, "renderGrey", c - 3.3, c + 3.3, -0.1, 0.9, L[1] + 3.4, L[1] + 4.0);

  // the portal: two deep piers and a flat roof with beams under it
  for (const d of [D0, D1 - 2.6]) put(B, AX, "stoneWarm", HALL - 0.1, FRONT, d, d + 2.6, STEPS - 0.3, PORTAL - 1.3);
  put(B, AX, "stoneWarm", HALL - 0.2, FRONT + 0.3, D0, D1, PORTAL - 1.3, PORTAL);
  for (const s of [134.9, 136.6, 138.3]) put(B, AX, "stoneWarm", s - 0.2, s + 0.2, D0 + 2.6, D1 - 2.6, PORTAL - 1.75, PORTAL - 1.3);

  // the landing and the steps down to the plaza, with a low wall down each side
  put(B, AX, "renderGrey", HALL - 0.1, S0, D0, D1, FOOT, STEPS);
  for (let i = 0; i < RISERS; i++) put(B, AX, "renderGrey", S0 + i * TREAD, S0 + (i + 1) * TREAD, D0 + 0.4, D1 - 0.4, FOOT, STEPS - (i + 1) * RISE);
  const P = (s, d, y) => { const [x, z] = at(s, d); return [x, y, z]; };
  const s1 = S0 + RISERS * TREAD + 0.6, y0 = STEPS + 0.9, y1 = 0.8;
  for (const [d0, d1] of [[D0 - 0.05, D0 + 0.45], [D1 - 0.45, D1 + 0.05]]) {
    put(B, AX, "renderGrey", FRONT, S0, d0, d1, FOOT, y0);
    B.quad("renderGrey", P(S0, d1, FOOT), P(s1, d1, FOOT), P(s1, d1, y1), P(S0, d1, y0));
    B.quad("renderGrey", P(s1, d0, FOOT), P(S0, d0, FOOT), P(S0, d0, y0), P(s1, d0, y1));
    B.quad("renderGrey", P(S0, d0, y0), P(S0, d1, y0), P(s1, d1, y1), P(s1, d0, y1));
    B.quad("renderGrey", P(s1, d1, FOOT), P(s1, d0, FOOT), P(s1, d0, y1), P(s1, d1, y1));
  }
  B.flush(b);
}
