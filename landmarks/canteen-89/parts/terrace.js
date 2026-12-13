// The terrace before the canteens' glazed front, and the broad stair up to it from the plaza (panorama 62): west
// of the stair the terrace stands on a grey stone plinth 2.5 m behind the slab's edge, with a low dark opening at
// the plaza; the stair climbs three steps to a landing, where the columns stand, then 21 more to the terrace.
import { Boxes } from "../../kit/plan.js";
import { A1, FOOT, FR, LANDING, S, TERRACE } from "./common.js";

const RISE = 0.15, TREAD = 0.3;

export function terrace(b) {
  const boxes = new Boxes();
  // every solid of the terrace goes down 0.1 m below FOOT, so that its bottoms never lie in the walls' plane
  const add = (s0, s1, d0, d1, y0, y1, m = "renderGrey") => boxes.add(m, A1, FR, s0, s1, d0, d1, y0 === FOOT ? FOOT - 0.1 : y0, y1);
  const [g0, g1] = S.garage, [t0, t1] = S.stair, front = -4.5;
  // west of the stair: the plinth's front with the opening, and the terrace behind it
  add(S.red - 0.1, g0, front, S.plinth, FOOT, TERRACE);
  add(g1, t0, front, S.plinth, FOOT, TERRACE);
  add(g0, g1, front, S.plinth, 2.3, TERRACE);
  add(g0, g1, front, S.plinth, FOOT, 0);
  add(g0, g1, front - 0.05, front + 0.05, 0, 2.3, "void");
  add(S.red - 0.1, t0, S.back - 0.3, front, FOOT, TERRACE);
  // the stair: three steps to the landing, 21 to the terrace, and the terrace's deck behind
  const low = Math.round(LANDING / RISE), high = Math.round((TERRACE - LANDING) / RISE);
  const d1 = -low * TREAD, d2 = -4.0, d3 = d2 - high * TREAD;
  for (let k = 0; k < low; k++) add(t0, t1, d1, -k * TREAD, FOOT, (k + 1) * RISE);
  add(t0, t1, d2, d1, FOOT, LANDING);
  for (let k = 0; k < high; k++) add(t0, t1, d3, d2 - k * TREAD, FOOT, LANDING + (k + 1) * RISE);
  add(t0, t1, S.back - 0.3, d3, FOOT, TERRACE);
  boxes.flush(b);
}
