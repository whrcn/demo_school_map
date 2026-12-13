// The tower's roof. First the eaves: a skirt of dark grey round tiles on all four sides whose corners turn up
// strongly. On it a roof of two ridges that cross (shizi ji), with a gable to each of the four sides
// (Commons 124 and 175, panorama 91).
import { Boxes } from "../../kit/plan.js";
import { TOWER } from "./common.js";
import { HD, TW, at3, dir3, face, beam, roofSide } from "./shapes.js";

/** The red five-pointed star on the south gable (Commons 54, 124, 189): its points' radius. */
const STAR = 1.05;

const E = TW + TOWER.over, L = 2 * E, Y = TOWER.top - TOWER.drop, BC = HD - TOWER.depth / 2;
const C = E - TOWER.run, G = TOWER.gable, Y1 = Y + TOWER.rise, OH = 0.4;
const slope = (u) => { const t = Math.min(u, TOWER.run) / TOWER.run; return TOWER.rise * (0.45 * t + 0.55 * t * t); };
const lift = (s, u) => TOWER.lift * Math.max(0, 1 - Math.min(s, L - s) / 4.5) ** 2 * Math.max(0, 1 - u / 3.2);

export function towerRoof(b) {
  const bx = new Boxes();
  const breaks = [0, 0.9, 1.8, 2.8, TOWER.run];
  const side = (e0, e, i) => roofSide(bx, { e0, e, i, L, y: Y, breaks, cap: TOWER.run, h: slope, lift, wall: TOWER.over, step: 0.4 });
  side([-E, BC + E], [1, 0], [0, -1]);
  side([-E, BC - E], [1, 0], [0, 1]);
  side([-E, BC - E], [0, 1], [1, 0]);
  side([E, BC - E], [0, 1], [-1, 0]);
  // the ridges down the four hips to the turned-up corners
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) {
    const H = [0.25, ...breaks.slice(1)].map((u) => [sa * (E - u), Y + slope(u) + lift(u, u), BC + sb * (E - u)]);
    for (let k = 0; k < H.length - 1; k++) beam(bx, "roofDark", H[k], H[k + 1], 0.32, -0.06, 0.3);
  }
  // the crossed roof. Each gable looks along q; p runs across it. A point (p, y, q) for the gable `g`:
  const frames = [(p, q) => [p, BC + q], (p, q) => [-p, BC - q], (p, q) => [q, BC - p], (p, q) => [-q, BC + p]];
  for (const f of frames) {
    const P = (p, y, q) => { const [a, bb] = f(p, q); return [a, y, bb]; };
    const W = (p, y, q) => at3(...P(p, y, q));
    const out = dir3(...P(0, 0, 1).map((v, k) => (k === 2 ? v - BC : v)));
    // the gable: red timber, set back under the roof's end
    face(bx, "trim", [W(-C, Y1 - 0.4, C - 0.06), W(C, Y1 - 0.4, C - 0.06), W(0, Y1 + G - 0.15, C - 0.06)], out);
    // a finial on the gable's head and a turned-up end at the foot of each of its ridges
    beam(bx, "roofDark", P(0, Y1 + G, C + OH - 0.45), P(0, Y1 + G, C + OH + 0.05), 0.36, 0.4, 0.95);
    for (const sg of [-1, 1]) {
      // the slope to this side of the gable's ridge, out to the valley
      face(bx, "roofDark", [W(0, Y1 + G, 0), W(0, Y1 + G, C + OH), W(sg * C, Y1, C + OH), W(sg * C, Y1, C)], [0, 1, 0]);
      for (let q = 0.5; q < C + OH - 0.1; q += 0.4) {
        const p = Math.min(q, C);
        beam(bx, "roofDark", P(0, Y1 + G, q), P(sg * p, Y1 + G * (1 - p / C), q), 0.17, -0.02, 0.09);
      }
      beam(bx, "paintRed", P(sg * C, Y1, C + OH - 0.08), P(0, Y1 + G, C + OH - 0.08), 0.12, -0.5, -0.12);
      beam(bx, "roofDark", P(sg * C, Y1, C + OH - 0.12), P(0, Y1 + G, C + OH - 0.12), 0.34, -0.06, 0.3);
      beam(bx, "roofDark", P(sg * (C + 0.1), Y1, C + OH - 0.12), P(sg * (C - 0.35), Y1 + 0.3, C + OH - 0.12), 0.36, 0.2, 0.7);
    }
    // half of a ridge, from the middle to the gable's head
    beam(bx, "roofDark", P(0, Y1 + G, -0.2), P(0, Y1 + G, C + OH), 0.4, -0.15, 0.45);
  }
  // the finial where the ridges cross
  beam(bx, "roofDark", [-0.3, Y1 + G, BC], [0.3, Y1 + G, BC], 0.6, 0.4, 1.1);
  // the star, before the south gable
  const q = BC + C + OH + 0.06, cy = Y1 + 0.25 + 0.81 * STAR;
  const tip = (k, r, dq = 0) => at3(r * Math.sin((k * Math.PI) / 5), cy + r * Math.cos((k * Math.PI) / 5), q + dq);
  const south = dir3(0, 0, 1);
  for (let k = 0; k < 10; k++) {
    const r0 = k % 2 ? STAR * 0.4 : STAR, r1 = k % 2 ? STAR : STAR * 0.4;
    face(bx, "paintRed", [at3(0, cy, q + 0.14), tip(k, r0), tip(k + 1, r1)], south);
    face(bx, "paintRed", [tip(k, r0), tip(k + 1, r1), tip(k + 1, r1, -0.1), tip(k, r0, -0.1)], dir3(Math.sin(((k + 0.5) * Math.PI) / 5), Math.cos(((k + 0.5) * Math.PI) / 5), 0));
  }
  bx.flush(b);
}
