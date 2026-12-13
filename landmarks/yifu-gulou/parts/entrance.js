// The main entrance: the entrance block's east front (C's east face, 21.2 m, south to north), read in 205, which looks
// square at it, by scale on the face's length (204 the same from further south-east). Over a deep porch the upper
// storey: a plain band (the name, 逸夫館, on it, not drawn), three groups of four windows in dark frames with a
// strip of wall between them, a plain fascia to the top. The porch: two square piers under the strips; behind them,
// 3.2 m back, the glass doors and dark glazing across the porch; plain wall either side. Before it a flight of four
// steps across the porch's width. The forecourt, its paving and its low walls and lamps are not drawn.
import { Boxes, C, FOOT, LOW_ROOF, LOW_TOP, glazing, punched, wall } from "./common.js";

const W = "paint", STONE = "claddingPale";
/** Along the front from its south end (205: image x 190 to 800 for its 21.2 m): the porch, its piers, the upper
 * windows, the steps. */
export const PORCH = [6.0, 16.2], PIERS = [[6.8, 7.4], [13.9, 14.5]], WINDOWS = [[1.0, 6.3], [7.9, 13.3], [14.9, 20.1]];
export const STEPS = [4.8, 17.0];
/** Heights (205): the porch floor 0.6 m over the forecourt (four steps); the porch's opening to 3.9 m; the windows
 * 5.8 to 7.7 m; the top 10.0 m. */
const FLOOR = 0.6, OPENING = 3.9, WIN_Y = [5.8, 7.7];

export function entrance(b) {
  const x = new Boxes();
  const w = wall(C[C.length - 1], C[0]);
  const L = w.l, back = -3.9;
  // the upper storey's wall with its windows, and the solid behind it over the porch
  punched(x, w, { d0: -0.7, y0: OPENING, y1: LOW_TOP, holes: WINDOWS.map(([a, c]) => [a, c, ...WIN_Y]) });
  for (const [a, c] of WINDOWS) glazing(x, w, [a, c, ...WIN_Y], -0.25, { lights: 4, transom: 0.7 });
  x.add(W, w.p, w, 0, L, back, -0.6, OPENING, LOW_ROOF);
  // the ground storey's walls either side of the porch
  x.add(W, w.p, w, 0, PORCH[0], back, 0, FOOT, OPENING);
  x.add(W, w.p, w, PORCH[1], L, back, 0, FOOT, OPENING);
  // the porch: its floor, its piers, the glass across its back
  x.add(STONE, w.p, w, PORCH[0], PORCH[1], back + 0.05, 0, FOOT - 0.05, FLOOR);
  for (const [a, c] of PIERS) x.add(W, w.p, w, a, c, -0.6, 0, FLOOR, OPENING + 0.05);
  glazing(x, w, [PORCH[0], PORCH[1], FLOOR + 0.02, OPENING - 0.02], -3.2, { lights: 8, transom: 0.76 });
  // the steps, 0.15 m each, 0.6 m deep
  for (let i = 0; i < 4; i++) x.add(STONE, w.p, w, STEPS[0], STEPS[1], -0.02, 2.4 - 0.6 * i, FOOT - 0.05, 0.15 * (i + 1));
  x.flush(b);
}
