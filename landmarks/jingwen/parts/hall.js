// The fan-roofed hall west of the tower (panoramas 85 and 68). Its south-west side is one great roof that slopes
// down to low eaves along A1-A2, fanned with pale ribs that spread from its high corner beside the tower; its top
// rises from the west end to the tower. Under the eaves a low band of glass. The north-west face and the walls
// against the tower and the block behind are plain dark grey, with slit windows by the cube's rule on the
// north-west face (no photograph shows it near).
import { Boxes } from "../../kit/plan.js";
import { FOOT, HALL, HALL_EAVE, HALL_PITCH, hallRidge, hallTop, hallUV, hallXZ, wallsOfRing } from "./common.js";
import { curtain, holed, roof, slits, upright } from "./faces.js";

/** The hall's top: the sloping roof, or the level of its ridge, whichever is lower (cut where they meet). */
export const HALL_T = {
  at: hallTop,
  cuts: [(x, z) => { const [u, v] = hallUV(x, z); return HALL_EAVE + HALL_PITCH * v - hallRidge(u); }],
};
/** The ribs' meeting point (u, v), just inside the high corner by the tower. */
const FOCUS = [47.5, 16.5];
/** The glazed band under the eaves of A1-A2 (panorama 68: a dark strip at the foot of the roof). */
const GLAZE = [0.4, 3.6];

export function hall(b) {
  const boxes = new Boxes();
  for (const w of wallsOfRing(HALL)) {
    if (w.k === 1) {
      // A1-A2: the low wall under the eaves, mostly glass
      upright(boxes, "screenGrey", w, 0, w.l, 0, FOOT, GLAZE[0]);
      upright(boxes, "screenGrey", w, 0, w.l, 0, GLAZE[1], HALL_T);
      curtain(boxes, w, 11, 0.6, w.l - 0.6, GLAZE[0] - 0.02, GLAZE[1] + 0.02, { d: -0.4, col: 1.8, row: 3.22, glass: "glass", share: 0.15 });
      for (const s of [0.3, w.l - 0.3]) boxes.add("screenGrey", w.p, w, s - 0.3, s + 0.3, -0.55, 0, GLAZE[0] - 0.1, GLAZE[1] + 0.1);
      boxes.add("screenGrey", w.p, w, 0, w.l, -0.55, 0.02, GLAZE[1] - 0.01, GLAZE[1] + 0.25);
      boxes.add("screenGrey", w.p, w, 0, w.l, -0.55, 0.02, GLAZE[0] - 0.25, GLAZE[0] + 0.01);
      // the eaves' edge: a slim fascia standing proud
      upright(boxes, "screenGrey", w, -0.2, w.l + 0.2, 0.35, GLAZE[1] + 0.25, HALL_EAVE + 0.15);
    } else if (w.k === 0) {
      holed(boxes, "screenGrey", w, 0, w.l, FOOT, HALL_T, slits(w, 10, 0, w.l, Math.min(HALL_EAVE + 1, 6)));
    } else if (w.k === 4) upright(boxes, "screenGrey", w, 0, w.l, 0, FOOT, HALL_T); // T7-A0; A2-B0 and B0-T7 are behind the tower's glass
  }
  roof(boxes, "roofGrey", HALL, HALL_T);
  // the ribs: pale strips from the focus to the eaves along A1-A2 and the west end, on the roof
  const targets = [];
  for (let u = 1.5; u < 46; u += 3.2) targets.push([u, 0]);
  for (let v = 2.5; v < 12; v += 3.2) targets.push([0, v]);
  for (const [u, v] of targets) rib(boxes, FOCUS, [u, v]);
  boxes.flush(b);
}

/** A rib 0.3 m wide from (u, v) to (u, v), 0.12 m over the roof, in pieces about 1 m long. */
function rib(boxes, from, to) {
  const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]));
  const du = (to[0] - from[0]) / n, dv = (to[1] - from[1]) / n, l = Math.hypot(du, dv);
  const side = [(-dv / l) * 0.15, (du / l) * 0.15];
  const at = (u, v) => { const [x, z] = hallXZ(u, v); return [x, hallTop(x, z) + 0.12, z]; };
  for (let k = 0; k < n; k++) {
    const u0 = from[0] + k * du, v0 = from[1] + k * dv, u1 = u0 + du, v1 = v0 + dv;
    const P = [at(u0 - side[0], v0 - side[1]), at(u1 - side[0], v1 - side[1]), at(u1 + side[0], v1 + side[1]), at(u0 + side[0], v0 + side[1])];
    const ab = [P[1][0] - P[0][0], P[1][2] - P[0][2]], ac = [P[2][0] - P[0][0], P[2][2] - P[0][2]];
    if (ab[1] * ac[0] - ab[0] * ac[1] > 0) boxes.quad("claddingPale", ...P);
    else boxes.quad("claddingPale", P[0], P[3], P[2], P[1]);
  }
}

