// The main entrance on the west front (panorama 77): a recess under the red band, glass doors and screens at its
// back in dark frames, a grey ceiling, and a platform of three broad steps across it and the side door south of
// it. The building's name in metal letters on the red band over it is left out (no words).
import { Boxes } from "../../kit/plan.js";
import { ENTRY, FLOOR, FOOT, WALL } from "./common.js";

export function entrance(b) {
  const w = WALL.west, x = new Boxes();
  const a = ENTRY.s - ENTRY.w / 2, c = ENTRY.s + ENTRY.w / 2, d = ENTRY.depth, h = ENTRY.head;
  // the ceiling of the recess
  x.add("grey", w.p, w, a - 0.05, c + 0.05, -(d + 0.05), -0.2, h - 0.05, h + 0.25);
  // the glass wall at its back: frames every 1.35 m, a transom at the doors' head, a frame along the floor
  const n = Math.round((c - a) / 1.35);
  for (let i = 0; i <= n; i++) {
    const s = a + 0.05 + (i * (c - a - 0.1)) / n;
    x.add("iron", w.p, w, s - 0.05, s + 0.05, -d, -(d - 0.1), FLOOR, h);
  }
  x.add("iron", w.p, w, a, c, -d, -(d - 0.12), 2.75, 2.85);
  x.add("iron", w.p, w, a, c, -d, -(d - 0.08), FLOOR, FLOOR + 0.12);
  // the side door: a frame round its glass
  const [u, v] = ENTRY.side;
  for (const s of [u + 0.06, (u + v) / 2, v - 0.06]) x.add("iron", w.p, w, s - 0.05, s + 0.05, -0.45, -0.33, FLOOR, 3.0);
  x.add("iron", w.p, w, u, v, -0.45, -0.33, 2.9, 3.0);
  // the platform at the floor's level, in the recess and in front of both doors, and its three steps
  const p0 = a - 1.6, p1 = v + 0.9;
  x.add("grey", w.p, w, p0, p1, -(d + 0.1), 1.0, FOOT, FLOOR);
  x.add("grey", w.p, w, p0 - 0.02, p1 + 0.02, 0.9, 1.4, FOOT, FLOOR - 0.15);
  x.add("grey", w.p, w, p0 - 0.04, p1 + 0.04, 1.3, 1.8, FOOT, FLOOR - 0.3);
  x.flush(b);
}
