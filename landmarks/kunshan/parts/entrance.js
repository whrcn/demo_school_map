// The west front's ground storey and the entrance (panorama 31, through trees, about 100 m away): pale grey stone
// piers, one a bay, standing a little proud of the dark grey wall over them, with tall dark glazed openings between
// them in thin dark frames; over two bays a wider glazed opening, the entrance, with a landing and three steps
// before it. The first bay at the north end is plain stone (panorama 63: the plain strip by the corner).
import { Boxes } from "../../kit/plan.js";
import { BASE, CORE, ENTRY, FLOOR, FOOT, GROUND_OPEN, LAND, PIER, STEP, TREAD, WALL_BACK, WEST, bays } from "./common.js";

const STONE = "claddingPale";

export function entrance(b) {
  const x = new Boxes(), w = WEST;
  const { n, bay, at } = bays(w);
  const front = 0.04, back = WALL_BACK - 0.05;
  // the openings: [s0, s1, height over the floor]
  const open = [];
  for (let j = 1; j < n; j++) {
    if (j === ENTRY.bay0) { open.push([at(j) + PIER / 2, at(j + 2) - PIER / 2, ENTRY.open, true]); j++; continue; }
    open.push([at(j) + PIER / 2, at(j + 1) - PIER / 2, GROUND_OPEN, false]);
  }
  const stone = (s0, s1, y0, y1) => { if (s1 - s0 > 0.01 && y1 - y0 > 0.01) x.add(STONE, w.p, w, s0, s1, back, front, y0, y1); };
  // the stone: under the openings, the piers between them, and over them up to the dark wall (its top in the
  // wall's solid); a little past both ends, so that its ends stand clear of the next walls' planes
  const y0 = FOOT - 0.05, y1 = BASE + 0.02;
  let s = -0.04;
  for (const [u, v, h] of open) {
    stone(s, u, y0, y1);
    stone(u, v, y0, FLOOR);
    stone(u, v, FLOOR + h, y1);
    s = v;
  }
  stone(s, w.l + 0.04, y0, y1);
  // the frames in the openings: upright bars about 1.3 m apart and a rail at door height, a little before the glass
  for (const [u, v, h, door] of open) {
    const k = Math.max(2, Math.round((v - u) / 1.3));
    for (let i = 1; i < k; i++) {
      const m = u + ((v - u) * i) / k;
      x.add("iron", w.p, w, m - 0.04, m + 0.04, -(CORE + 0.015), -(CORE - 0.06), FLOOR - 0.03, FLOOR + h + 0.03);
    }
    const r = FLOOR + (door ? 2.6 : 2.4);
    x.add("iron", w.p, w, u - 0.03, v + 0.03, -(CORE + 0.015), -(CORE - 0.06), r - 0.05, r + 0.05);
  }
  // the landing and the steps before the entrance, across its two bays, going under the wall
  const e0 = at(ENTRY.bay0), e1 = at(ENTRY.bay0 + 2);
  x.add(STONE, w.p, w, e0, e1, -0.3, LAND, FOOT - 0.2, FLOOR);
  for (let k = 1; k <= 3; k++) x.add(STONE, w.p, w, e0 - 0.3 * k, e1 + 0.3 * k, -0.3, LAND + k * TREAD, FOOT - 0.2, FLOOR - k * STEP);
  x.flush(b);
}

/** The door: the foot of the steps, in the middle of the entrance, in the model's frame. */
export function doorPoint() {
  const w = WEST, { at } = bays(w);
  const s = (at(ENTRY.bay0) + at(ENTRY.bay0 + 2)) / 2, d = LAND + 3 * TREAD;
  return [w.p[0] + s * w.t[0] + d * w.n[0], w.p[1] + s * w.t[1] + d * w.n[1]];
}
