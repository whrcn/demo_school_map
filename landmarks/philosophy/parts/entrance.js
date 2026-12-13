// The main entrance on the front (panorama 40, 哲学系 in gold on its band, not drawn): a portal of pale grey stone
// standing proud of the brick through the two lower storeys, two broad piers on plinths, a deep band over them under
// a thin cornice; between the piers a glazed wall in a grid of dark frames. Before it a landing and seven steps down
// to the road, between low stone cheeks.
import { Boxes } from "../../kit/plan.js";
import { FOOT, GROUND, PORTAL, WALL, at } from "./common.js";

export function entrance(b) {
  const x = new Boxes(), F = WALL.front, p = F.p, P = PORTAL;
  // the piers on their plinths
  for (const [a, c] of [[P.s0, P.s0 + P.pier], [P.s1 - P.pier, P.s1]]) {
    x.add("renderGrey", p, F, a - 0.1, c + 0.1, -0.08, P.out + 0.12, GROUND - 0.05, GROUND + 0.6);
    x.add("claddingPale", p, F, a, c, -0.05, P.out, GROUND + 0.05, P.band);
  }
  // a narrower pilaster on each pier's inner side, a step back from its face (panorama 40)
  for (const [a, c] of [[P.s0 + P.pier, P.s0 + P.pier + 0.6], [P.s1 - P.pier - 0.6, P.s1 - P.pier]]) {
    x.add("claddingPale", p, F, a - 0.05, c, -0.05, P.out - 0.35, GROUND + 0.05, P.band);
  }
  // the band and the cornice over it
  x.add("claddingPale", p, F, P.s0, P.s1, -0.05, P.out + 0.1, P.band, P.top);
  x.add("claddingPale", p, F, P.s0 - 0.15, P.s1 + 0.15, -0.05, P.out + 0.3, P.top, P.cornice);
  // the glazed wall between the piers, a little in front of the brick
  const g0 = P.s0 + P.pier + 0.6, g1 = P.s1 - P.pier - 0.6;
  // the dark lintel over it, set back under the band
  x.add("iron", p, F, g0 - 0.06, g1 + 0.06, 0.25, 0.9, P.glass - 0.1, P.band + 0.05);
  x.add("glass", p, F, g0 - 0.02, g1 + 0.02, 0.28, 0.32, GROUND - 0.02, P.glass);
  const n = Math.round((g1 - g0) / 1.6);
  for (let i = 1; i < n; i++) {
    const s = g0 + ((g1 - g0) * i) / n;
    x.add("iron", p, F, s - 0.05, s + 0.05, 0.33, 0.4, GROUND - 0.04, P.glass - 0.08);
  }
  for (const y of [GROUND + 2.6, GROUND + 4.4]) x.add("iron", p, F, g0, g1, 0.33, 0.4, y - 0.05, y + 0.05);
  // the landing and the steps, a little wider than the portal
  const [s0, s1] = P.steps, d0 = P.out + P.landing;
  x.add("renderGrey", p, F, s0, s1, -0.05, d0, FOOT + 0.07, GROUND);
  for (let k = 1; k <= 7; k++) x.add("renderGrey", p, F, s0, s1, d0 + (k - 1) * P.tread, d0 + k * P.tread, -0.4, GROUND - 0.15 * k);
  // the cheeks beside them
  for (const [a, c] of [[s0 - 0.4, s0], [s1, s1 + 0.4]]) {
    x.add("renderGrey", p, F, a, c, -0.07, d0, FOOT + 0.07, GROUND + 0.45);
    x.add("renderGrey", p, F, a, c, d0, d0 + 7 * P.tread, -0.4, GROUND - 0.35);
  }
  x.flush(b);
}

/** The foot of the steps' middle, for the docs: where the entrance meets the road. */
export const STEPS_FOOT = at(WALL.front.p, WALL.front, (PORTAL.s0 + PORTAL.s1) / 2, PORTAL.out + PORTAL.landing + 7 * PORTAL.tread);
