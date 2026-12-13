// The roofs, dark grey round tiles. The nave's: hip-and-gable (xieshan), its ridge the long way, a gable at each
// end standing in from the eaves, dark red with a red bargeboard (152, 100, 255; zh.wikipedia: "the main span a
// hip-and-gable roof"). The aisles': lean-to roofs from their eaves up against the nave, hipped at each end (152:
// the tiled hip either side of the towers). The roof over the doors and the towers' roofs are in front.js.
import { Boxes } from "../../kit/plan.js";
import { NAVE, RECESS, ROOF, AISLE, WING_BACK } from "./common.js";
import { HD, HW, at3, dir3, face, beam, roofSide } from "./shapes.js";

const o = ROOF.over, A0 = -HD + 0.2 - o, A1 = HD - RECESS + o, B0 = -NAVE - o, B1 = NAVE + o;
const LA = A1 - A0, LB = B1 - B0, R = LB / 2, Y = ROOF.y, CAP = ROOF.end;
/** The slope: hollow, steeper toward the ridge. Height above the eaves' edge at u inward. */
const slope = (u) => { const t = Math.min(u, R) / R; return ROOF.rise * (0.45 * t + 0.55 * t * t); };
const liftOf = (L) => (s, u) => ROOF.lift * Math.max(0, 1 - Math.min(s, L - s) / 6) ** 2 * Math.max(0, 1 - u / 4);
const LONG = [0, 1.3, 2.6, CAP, 5.9, R], SHORT = [0, 1.3, 2.6, CAP];

export function roof(b) {
  const bx = new Boxes();
  const side = (e0, e, i, L, breaks) => roofSide(bx, { e0, e, i, L, y: Y, breaks, cap: CAP, h: slope, lift: liftOf(L), wall: o });
  side([A0, B1], [1, 0], [0, -1], LA, LONG);
  side([A0, B0], [1, 0], [0, 1], LA, LONG);
  side([A0, B0], [0, 1], [1, 0], LB, SHORT);
  side([A1, B0], [0, 1], [-1, 0], LB, SHORT);

  const top = Y + ROOF.rise, mid = (B0 + B1) / 2;
  // the main ridge and a plain block at each of its ends (its carving is not drawn)
  beam(bx, "roofDark", [A0 + CAP - 0.1, top, mid], [A1 - CAP + 0.1, top, mid], 0.45, -0.2, ROOF.ridge);
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? A0 + CAP - 0.1 : A1 - CAP + 0.1;
    beam(bx, "roofDark", [a, top, mid], [a - sg * 0.45, top, mid], 0.5, ROOF.ridge - 0.1, ROOF.ridge + 0.3);
  }
  const ups = LONG.filter((u) => u >= CAP - 1e-6);
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? A0 : A1, g = a - sg * (CAP + 0.35), hint = dir3(sg, 0, 0);
    // the gable: dark red boards, set back under the roof's end
    for (let k = 0; k < ups.length - 1; k++) {
      const u0 = ups[k], u1 = ups[k + 1];
      face(bx, "paintRed", [at3(g, Y + slope(u0) - 0.3, B0 + u0), at3(g, Y + slope(u0) - 0.3, B1 - u0), at3(g, Y + slope(u1) - 0.3, B1 - u1), at3(g, Y + slope(u1) - 0.3, B0 + u1)], hint);
    }
    face(bx, "paintRed", [at3(g, Y + slope(CAP) - 0.3, B0 + CAP), at3(g, Y + slope(CAP) - 0.3, B1 - CAP), at3(g, Y + slope(CAP) - 1.2, B1 - CAP), at3(g, Y + slope(CAP) - 1.2, B0 + CAP)], hint);
    // the ridge along the gable's foot, on the head of the short slope
    beam(bx, "roofDark", [a - sg * (CAP + 0.1), Y + slope(CAP), B0 + CAP - 0.2], [a - sg * (CAP + 0.1), Y + slope(CAP), B1 - CAP + 0.2], 0.8, -0.3, 0.28);
    for (const [bb, db] of [[B0, 1], [B1, -1]]) {
      // the red bargeboard under the roof's end and the tiled ridge on it, down each side of the gable
      for (let k = 0; k < ups.length - 1; k++) {
        const P = (u, da) => [a - sg * (CAP + da), Y + slope(u), bb + db * u];
        beam(bx, "paintRed", P(ups[k], 0.1), P(ups[k + 1], 0.1), 0.14, -0.6, -0.12);
        beam(bx, "roofDark", P(ups[k], 0.14), P(ups[k + 1], 0.14), 0.36, -0.06, 0.3);
      }
      // the ridge down the hip to the turned-up corner
      const lift = liftOf(LA), H = [0.25, 1.3, 2.6, CAP].map((u) => [a - sg * u, Y + slope(u) + lift(u, u), bb + db * u]);
      for (let k = 0; k < H.length - 1; k++) beam(bx, "roofDark", H[k], H[k + 1], 0.3, -0.06, 0.26);
    }
  }

  // ---- the aisles' lean-to roofs ---------------------------------------------------------------------------
  const ao = AISLE.over, ye = AISLE.top + 0.15, run = HW + ao - NAVE, rise = AISLE.high - ye;
  const h = (u) => rise * Math.min(1, u / run) ** 0.92;
  const flat = () => 0;
  const s0 = -HD - ao, s1 = HD - WING_BACK + ao, L = s1 - s0;
  for (const sg of [1, -1]) {
    const brk = [0, run / 3, (2 * run) / 3, run];
    // the long slope, cut by a hip at each end
    roofSide(bx, { e0: [s0, sg * (HW + ao)], e: [1, 0], i: [0, -sg], L, y: ye, breaks: brk, cap: run, h, lift: flat, wall: ao, rafters: false });
    // the hipped ends: each a side twice the run long, centred on the nave's wall (its inner half is hidden in it)
    roofSide(bx, { e0: [s1, sg * (HW + ao)], e: [0, -sg], i: [-1, 0], L: 2 * run, y: ye, breaks: brk, cap: run, h, lift: flat, wall: ao, rafters: false });
    roofSide(bx, { e0: [s0, sg * (NAVE - run)], e: [0, sg], i: [1, 0], L: 2 * run, y: ye, breaks: brk, cap: run, h, lift: flat, wall: ao, rafters: false });
    // the ridges down the two hips
    for (const [se, ds] of [[s1, -1], [s0, 1]]) {
      const P = (u) => [se + ds * u, ye + h(u), sg * (HW + ao - u)];
      beam(bx, "roofDark", P(0.2), P(run), 0.26, -0.05, 0.22);
    }
  }
  bx.flush(b);
}
