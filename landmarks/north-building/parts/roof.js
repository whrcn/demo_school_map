// The body's roof: hip-and-gable (xieshan). Four slopes of dark grey round tiles rise from the eaves; the two
// long ones go up to the ridge, the two short ones stop at the foot of a gable that stands in from each end.
// The eaves' corners turn up. Seen in Commons 189, 54, 137 and 172, and in panorama 91.
import { Boxes } from "../../kit/plan.js";
import { WALL_TOP, ROOF } from "./common.js";
import { HL, HD, BS, at3, dir3, face, beam, roofSide } from "./shapes.js";

const o = ROOF.over, A0 = -HL - o, A1 = HL + o, B0 = -HD - o, B1 = BS + o;
const LA = A1 - A0, LB = B1 - B0, R = LB / 2, Y = WALL_TOP - ROOF.drop, CAP = ROOF.end;
/** The slope: a little hollow, steeper toward the ridge. Height above the eaves' edge at u inward. */
export const slope = (u) => { const t = Math.min(u, R) / R; return ROOF.rise * (0.72 * t + 0.28 * t * t); };
const liftOf = (L) => (s, u) => ROOF.lift * Math.max(0, 1 - Math.min(s, L - s) / 6) ** 2 * Math.max(0, 1 - u / 4);
const LONG = [0, 1.3, 2.6, CAP, 6.6, 8.6, R], SHORT = [0, 1.3, 2.6, CAP];
/** The roof's height at (a, b) of the building's frame, between the gables. */
export const roofAt = (b) => Y + slope(Math.min(b - B0, B1 - b));

export function roof(b) {
  const bx = new Boxes();
  const side = (e0, e, i, L, breaks) => roofSide(bx, { e0, e, i, L, y: Y, breaks, cap: CAP, h: slope, lift: liftOf(L), wall: o });
  side([A0, B1], [1, 0], [0, -1], LA, LONG);
  side([A0, B0], [1, 0], [0, 1], LA, LONG);
  side([A0, B0], [0, 1], [1, 0], LB, SHORT);
  side([A1, B0], [0, 1], [-1, 0], LB, SHORT);

  const top = Y + ROOF.rise, mid = (B0 + B1) / 2;
  // the main ridge and the ornament at each of its ends (a plain block: its carving is not drawn)
  beam(bx, "roofDark", [A0 + CAP - 0.1, top, mid], [A1 - CAP + 0.1, top, mid], 0.5, -0.2, ROOF.ridge);
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? A0 + CAP - 0.1 : A1 - CAP + 0.1;
    beam(bx, "roofDark", [a, top, mid], [a - sg * 0.5, top, mid], 0.56, ROOF.ridge - 0.1, ROOF.ridge + 0.75);
    beam(bx, "roofDark", [a - sg * 0.45, top, mid], [a - sg * 1.1, top, mid], 0.56, ROOF.ridge - 0.1, ROOF.ridge + 0.3);
  }
  const ups = LONG.filter((u) => u >= CAP - 1e-6);
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? A0 : A1, g = a - sg * (CAP + 0.4), hint = dir3(sg, 0, 0);
    // the gable: red timber lattice, set back under the roof's end
    for (let k = 0; k < ups.length - 1; k++) {
      const u0 = ups[k], u1 = ups[k + 1];
      face(bx, "paintRed", [at3(g, Y + slope(u0) - 0.3, B0 + u0), at3(g, Y + slope(u0) - 0.3, B1 - u0), at3(g, Y + slope(u1) - 0.3, B1 - u1), at3(g, Y + slope(u1) - 0.3, B0 + u1)], hint);
    }
    face(bx, "paintRed", [at3(g, Y + slope(CAP) - 0.3, B0 + CAP), at3(g, Y + slope(CAP) - 0.3, B1 - CAP), at3(g, Y + slope(CAP) - 1.2, B1 - CAP), at3(g, Y + slope(CAP) - 1.2, B0 + CAP)], hint);
    // the ridge along the gable's foot, on the head of the short slope
    beam(bx, "roofDark", [a - sg * (CAP + 0.1), Y + slope(CAP), B0 + CAP - 0.2], [a - sg * (CAP + 0.1), Y + slope(CAP), B1 - CAP + 0.2], 0.9, -0.3, 0.32);
    for (const [bb, db] of [[B0, 1], [B1, -1]]) {
      // the bargeboard under the roof's end and the ridge on it, down each side of the gable
      for (let k = 0; k < ups.length - 1; k++) {
        const P = (u, da) => [a - sg * (CAP + da), Y + slope(u), bb + db * u];
        beam(bx, "paintRed", P(ups[k], 0.1), P(ups[k + 1], 0.1), 0.14, -0.55, -0.12);
        beam(bx, "roofDark", P(ups[k], 0.14), P(ups[k + 1], 0.14), 0.4, -0.06, 0.34);
      }
      // the ridge down the hip to the turned-up corner
      const lift = liftOf(LA), H = [0.25, 1.3, 2.6, CAP].map((u) => [a - sg * u, Y + slope(u) + lift(u, u), bb + db * u]);
      for (let k = 0; k < H.length - 1; k++) beam(bx, "roofDark", H[k], H[k + 1], 0.34, -0.06, 0.3);
    }
  }
  bx.flush(b);
}
