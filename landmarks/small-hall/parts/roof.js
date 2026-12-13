// The roof: hip-and-gable (museum: "歇山顶", smoke-grey round tiles), its ridge the long way, east-west. Its eaves
// run round all four walls at one height over the corbelled courses; a small gable stands in from the eaves at
// each end. No picture shows it (52: trees and the bell pavilion's roof hide everything above 3.6 m over the sill),
// so its pitch, its gables' place and its corners' turn-up follow 大礼堂's (../../great-hall/parts/roof.js, from
// which this is drawn), and it is drawn plainly: the gables in the walls' brick, no ridge ornaments, no cross
// (museum: the cross on the ridge's middle was taken down), no red rafters' ends.
import { Boxes } from "../../kit/plan.js";
import { WALL_TOP, ROOF } from "./common.js";
import { HD, HW, at3, dir3, face, beam, roofSide } from "./shapes.js";

const o = ROOF.over, A0 = -HD - o, A1 = HD + o, B0 = -HW - o, B1 = HW + o;
const LA = A1 - A0, LB = B1 - B0, R = LB / 2, CAP = ROOF.end;
/** The slope: hollow, steeper toward the ridge. Height above the eaves' edge at u inward. */
const slope = (u) => { const t = Math.min(u, R) / R; return ROOF.rise * (0.45 * t + 0.55 * t * t); };
/** The eaves' edge: the slope passes 0.1 m over the walls' top course. */
const Y = WALL_TOP - slope(o) + 0.1;
const liftOf = (L) => (s, u) => ROOF.lift * Math.max(0, 1 - Math.min(s, L - s) / 3) ** 2 * Math.max(0, 1 - u / 2);
const LONG = [0, 0.7, CAP, 2.7, R], SHORT = [0, 0.7, CAP];
const GABLE = "brickGrey";

export function roof(b) {
  const bx = new Boxes();
  const side = (e0, e, i, L, breaks) => roofSide(bx, { e0, e, i, L, y: Y, breaks, cap: CAP, h: slope, lift: liftOf(L), wall: o });
  side([A0, B1], [1, 0], [0, -1], LA, LONG);
  side([A0, B0], [1, 0], [0, 1], LA, LONG);
  side([A0, B0], [0, 1], [1, 0], LB, SHORT);
  side([A1, B0], [0, 1], [-1, 0], LB, SHORT);

  const top = Y + ROOF.rise, mid = (B0 + B1) / 2;
  // the main ridge and a plain block at each of its ends
  beam(bx, "roofDark", [A0 + CAP - 0.1, top, mid], [A1 - CAP + 0.1, top, mid], 0.4, -0.2, ROOF.ridge);
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? A0 + CAP - 0.1 : A1 - CAP + 0.1;
    beam(bx, "roofDark", [a, top, mid], [a - sg * 0.35, top, mid], 0.44, ROOF.ridge - 0.1, ROOF.ridge + 0.2);
  }
  const ups = LONG.filter((u) => u >= CAP - 1e-6);
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? A0 : A1, g = a - sg * (CAP + 0.25), hint = dir3(sg, 0, 0);
    // the gable, set back under the roof's end
    for (let k = 0; k < ups.length - 1; k++) {
      const u0 = ups[k], u1 = ups[k + 1];
      face(bx, GABLE, [at3(g, Y + slope(u0) - 0.25, B0 + u0), at3(g, Y + slope(u0) - 0.25, B1 - u0), at3(g, Y + slope(u1) - 0.25, B1 - u1), at3(g, Y + slope(u1) - 0.25, B0 + u1)], hint);
    }
    face(bx, GABLE, [at3(g, Y + slope(CAP) - 0.25, B0 + CAP), at3(g, Y + slope(CAP) - 0.25, B1 - CAP), at3(g, Y + slope(CAP) - 0.9, B1 - CAP), at3(g, Y + slope(CAP) - 0.9, B0 + CAP)], hint);
    // the ridge along the gable's foot, on the head of the end's short slope
    beam(bx, "roofDark", [a - sg * (CAP + 0.05), Y + slope(CAP), B0 + CAP - 0.15], [a - sg * (CAP + 0.05), Y + slope(CAP), B1 - CAP + 0.15], 0.75, -0.25, 0.3);
    for (const [bb, db] of [[B0, 1], [B1, -1]]) {
      // the tiled verge down each side of the gable
      for (let k = 0; k < ups.length - 1; k++) {
        const P = (u) => [a - sg * (CAP + 0.12), Y + slope(u), bb + db * u];
        beam(bx, "roofDark", P(ups[k]), P(ups[k + 1]), 0.32, -0.35, 0.26);
      }
      // the ridge down the hip to the turned-up corner
      const lift = liftOf(LA), H = [0.2, 0.7, CAP].map((u) => [a - sg * u, Y + slope(u) + lift(u, u), bb + db * u]);
      for (let k = 0; k < H.length - 1; k++) beam(bx, "roofDark", H[k], H[k + 1], 0.26, -0.05, 0.22);
    }
  }
  bx.flush(b);
}
