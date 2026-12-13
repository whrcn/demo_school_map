// The terrace along the east front at the fifth canteen's level, and the main stair down from it to the plaza
// (panoramas 48 and 9): a white-tiled plinth under a grey stone deck, a glass balustrade at its edge where no
// stair is, and thirty steps the width of the porch.
import * as THREE from "three";
import { Boxes, inset, orient } from "../../kit/plan.js";
import { A12, FRONT, OUTER, TERRACE } from "./common.js";

/** Along the front (s from A12): the terrace from the glass block's fifth-canteen door to the north end; the
 * stair before the porch. Out of the front (d): the plinth's face, and the stair's foot (panorama 48: the stair
 * is about as deep again as the terrace, its foot some 16 m out). */
export const DECK = { s: [19.0, 54.0], edge: 5.95 };
export const STAIR = { s: [28.0, 44.0], foot: 16.0, steps: 30 };

export function terrace(b) {
  const boxes = new Boxes();
  const add = (m, s0, s1, d0, d1, y0, y1) => boxes.add(m, A12, FRONT, s0, s1, d0, d1, y0, y1);
  // the deck, 0.1 m over the plinth's face, and its floor in the porch
  add("renderGrey", DECK.s[0] + 0.05, DECK.s[1], -0.3, DECK.edge + 0.1, TERRACE - 0.3, TERRACE);
  const notch = orient([OUTER[13], OUTER[14], OUTER[15], OUTER[16]]);
  const shape = new THREE.Shape(inset(notch, -0.1).map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, TERRACE - 0.3, 0);
  b.add(g, "renderGrey");
  // the white-tiled plinth: its face where no stair is, its south end, its north end against the fin
  for (const [s0, s1] of [[DECK.s[0], STAIR.s[0]], [STAIR.s[1], DECK.s[1] + 0.05]]) add("claddingPale", s0, s1, DECK.edge - 0.35, DECK.edge, -0.3, TERRACE - 0.2);
  add("claddingPale", DECK.s[0] - 0.1, DECK.s[0] + 0.25, -0.2, DECK.edge, -0.3, TERRACE - 0.2);
  add("claddingPale", DECK.s[1] - 0.25, DECK.s[1] + 0.1, 3.6, DECK.edge, -0.3, TERRACE - 0.2);
  // the glass balustrade on the plinth, with a grey rail
  for (const [s0, s1] of [[DECK.s[0] + 0.1, STAIR.s[0]], [STAIR.s[1], DECK.s[1] - 0.45]]) {
    add("glassPale", s0, s1, DECK.edge - 0.2, DECK.edge - 0.16, TERRACE, TERRACE + 1.1);
    add("grey", s0 - 0.03, s1 + 0.03, DECK.edge - 0.24, DECK.edge - 0.12, TERRACE + 1.1, TERRACE + 1.16);
  }
  // the main stair: each step a block from the plaza up, set back 0.35 m a step (rise 0.15 m)
  const run = (STAIR.foot - DECK.edge) / STAIR.steps, rise = TERRACE / STAIR.steps;
  for (let k = 0; k < STAIR.steps; k++) add("renderGrey", STAIR.s[0], STAIR.s[1], DECK.edge - 0.4, STAIR.foot - k * run, -0.3, (k + 1) * rise);
  boxes.flush(b);
}
