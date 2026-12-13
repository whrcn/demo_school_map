// B: the pale block on A's north side (WAY-189263726), in the same pale tile as A's base. Three parts on its
// outline: the low wing between it and Teaching Building 2, the east bar against A's north face with the hall's
// wall set back over it, and the tall block at its north end with a glass box before its north face (panoramas 4
// and 35). On its north face the low wing is brick with two rows of red-lined recesses (panorama 35).
import { Boxes, frameOf, inset, prism } from "../../kit/plan.js";
import { FOOT, GLASS, HALL_IN, HALL_TOP, LINK_TOP, LOW_BRICK, LOW_TOP, RINGS, TOWER_TOP } from "./common.js";
import { brickFace, paleFace } from "./faces.js";
import { MID, TOP_B, WIN_D, WIN_G } from "./base.js";

const [B0, B1, B2, B3, B4, B5, B6, B7] = RINGS["WAY-189263726"].outer;
const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
/** Where the tower's south face meets the east bar's east face: as far from B4 as B6 is from B5. */
const Q4 = lerp(B4, B3, Math.hypot(B6[0] - B5[0], B6[1] - B5[1]) / Math.hypot(B3[0] - B4[0], B3[1] - B4[1]));
export const LOW = [B7, B0, B1, B6], BAR = [B1, B2, B3, Q4, B6], TOWER = [B5, B6, Q4, B4];

/** A plan with each wall k moved inward by d[k]: each point where its two moved walls cross. */
function shrink(plan, d) {
  const n = plan.length, line = (k) => {
    const f = frameOf(plan[k], plan[(k + 1) % n]), p = plan[k];
    return { p: [p[0] - f.n[0] * d[k], p[1] - f.n[1] * d[k]], t: f.t };
  };
  return plan.map((_, k) => {
    const a = line((k + n - 1) % n), c = line(k);
    const det = a.t[0] * -c.t[1] + c.t[0] * a.t[1];
    const r = ((c.p[0] - a.p[0]) * -c.t[1] + c.t[0] * (c.p[1] - a.p[1])) / det;
    return [a.p[0] + a.t[0] * r, a.p[1] + a.t[1] * r];
  });
}
/** The hall's wall: back from the bar's west and east faces, on its line against A, the tower and the low wing. */
const HALL = shrink(BAR, [HALL_IN, 0, HALL_IN, 0, 0]);

const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
const G = { win: WIN_G, at: 0, pitch: 2.3 }, U = { win: WIN_D, frost: 1.0, at: 0, pitch: 2.3 };

export function hall(b) {
  const boxes = new Boxes();
  // the low wing: windows in two storeys on the south; brick over a pale base on the north; plain against
  // Teaching Building 2, whose wall stands there
  const ls = wall(B0, B1), ln = wall(B6, B7);
  paleFace(boxes, ls, FOOT, MID, G);
  paleFace(boxes, ls, MID, TOP_B, U);
  paleFace(boxes, ls, TOP_B, LOW_TOP, { at: 0 });
  paleFace(boxes, ln, FOOT, LOW_BRICK + 0.1, { ...G, win: [0.9, 3.3], at: -0.1 });
  brickFace(boxes, ln, 31, { foot: LOW_BRICK, rows: [5.15, 8.0], h: 2.45, top: LOW_TOP, apron: 0.8, margin: 1.2 });
  paleFace(boxes, wall(B7, B0), FOOT, LOW_TOP - 0.04, { at: 0, from: 0.64 });
  // the east bar: two storeys of windows and a band, a door near the low wing; the gap against A filled
  const bw = wall(B1, B2), be = wall(B3, Q4), door = [1.3, 4.3];
  paleFace(boxes, bw, FOOT, MID, { ...G, open: [door] });
  boxes.add("stoneWarm", bw.p, bw, door[0], door[1], -0.6, 0, 3.0, MID);
  boxes.add("screenGrey", bw.p, bw, door[0], door[1], -1.3, -1.0, FOOT, 3.05);
  for (const [s0, s1] of [[door[0], door[1] - 1.5], [door[1] - 1.5, door[1]]]) boxes.add("glass", bw.p, bw, s0 + 0.08, s1 - 0.08, -1.0, -0.94, 0.05, 2.95);
  for (const [s0, s1] of [[door[0] - 0.02, door[0] + 0.3], [door[1] - 0.3, door[1] + 0.02]]) boxes.add("stoneWarm", bw.p, bw, s0, s1, -1.2, -0.58, FOOT + 0.05, 3.0);
  for (const w of [bw, be]) {
    if (w === be) paleFace(boxes, w, FOOT, MID, G);
    paleFace(boxes, w, MID, TOP_B, U);
    paleFace(boxes, w, TOP_B, LINK_TOP, { at: 0 });
  }
  paleFace(boxes, wall(B2, B3), FOOT, 8.0, { at: 0.48 });
  // the hall's wall over the bar: a row of small square windows under its parapet (panorama 4)
  const H = (k) => wall(HALL[k], HALL[(k + 1) % HALL.length]);
  for (const k of [0, 2]) paleFace(boxes, H(k), LINK_TOP - 0.5, HALL_TOP, { win: [11.0, 11.8], pitch: 2.3, width: 0.8, at: 0 });
  paleFace(boxes, H(4), LINK_TOP - 0.5, HALL_TOP, { at: 0 });
  tower(boxes);
  boxes.flush(b);
  // the flat roofs behind their parapets
  prism(b, inset(LOW, 0.3), LOW_TOP - 0.7, LOW_TOP - 0.5, "roofGrey");
  prism(b, inset(BAR, 0.3), LINK_TOP - 0.7, LINK_TOP - 0.5, "roofGrey");
  prism(b, inset(HALL, 0.3), HALL_TOP - 0.7, HALL_TOP - 0.5, "roofGrey");
  prism(b, inset(TOWER, 0.3), TOWER_TOP - 0.7, TOWER_TOP - 0.5, "roofGrey");
}

/** The tall block: plain pale walls; the glass box on the north with the way in under it; a loggia and a slot
 * high in the south face over the hall (panorama 4); a deep slot high in the west face (panorama 35). */
function tower(boxes) {
  const n = wall(B4, B5), w = wall(B5, B6), s = wall(B6, Q4), e = wall(Q4, B4);
  const way = [GLASS.east + 5.0, n.l - GLASS.west - 0.4], loggia = [4.1, 6.5], slot = [9.1, 9.9], wslot = [2.0, 3.8];
  paleFace(boxes, n, FOOT, 4.4, { at: 0, open: [way] });
  paleFace(boxes, n, 4.4, TOWER_TOP, { at: 0 });
  paleFace(boxes, e, FOOT, TOWER_TOP, { at: 0 });
  paleFace(boxes, w, FOOT, 10.5, { at: 0 });
  paleFace(boxes, w, 10.5, 19.0, { at: 0, open: [wslot] });
  paleFace(boxes, w, 19.0, TOWER_TOP, { at: 0 });
  paleFace(boxes, s, LINK_TOP - 0.5, 14.5, { at: 0 });
  paleFace(boxes, s, 14.5, 17.9, { at: 0, open: [loggia, slot] });
  paleFace(boxes, s, 17.9, TOWER_TOP, { at: 0 });
  // the openings' linings: sides, a ceiling, a dark back with glass
  const open = (f, [s0, s1], y0, y1, deep) => {
    boxes.add("stoneWarm", f.p, f, s0 - 0.3, s0, -deep, -0.58, y0 - 0.3, y1 + 0.3);
    boxes.add("stoneWarm", f.p, f, s1, s1 + 0.3, -deep, -0.58, y0 - 0.3, y1 + 0.3);
    boxes.add("stoneWarm", f.p, f, s0, s1, -deep, -0.58, y1, y1 + 0.3);
    boxes.add("stoneWarm", f.p, f, s0, s1, -deep, -0.58, y0 - 0.3, y0);
    boxes.add("screenGrey", f.p, f, s0 - 0.05, s1 + 0.05, -deep - 0.2, -deep, y0 - 0.05, y1 + 0.05);
    boxes.add("glass", f.p, f, s0 + 0.1, s1 - 0.1, -deep + 0.02, -deep + 0.08, y0 + 0.1, y1 - 0.1);
  };
  open(n, way, 0.3, 4.4, 3.0);
  open(s, loggia, 14.5, 17.9, 2.0);
  open(s, slot, 14.5, 17.9, 0.9);
  open(w, wslot, 10.5, 19.0, 1.4);
  boxes.add("screenGrey", s.p, s, loggia[0], loggia[1], -0.4, -0.35, 15.5, 15.55);
  boxes.add("screenGrey", s.p, s, loggia[0], loggia[1], -0.4, -0.35, 14.5, 15.5);
  // the glass box: its frame of slabs and mullions, the glass inside them
  const g0 = GLASS.east, g1 = n.l - GLASS.west, D = GLASS.depth;
  const F = (...a) => boxes.add("screenGrey", n.p, n, ...a);
  F(g0 - 0.1, g1 + 0.1, 0.02, D + 0.1, GLASS.y0 - 0.35, GLASS.y0);
  F(g0 - 0.1, g1 + 0.1, 0.02, D + 0.1, GLASS.y1, GLASS.y1 + 0.35);
  boxes.add("glass", n.p, n, g0, g1, 0.05, D, GLASS.y0, GLASS.y1);
  const cols = Math.round((g1 - g0) / 1.5), rows = Math.round((GLASS.y1 - GLASS.y0) / 2.7);
  for (let i = 0; i <= cols; i++) { const c = g0 + ((g1 - g0) * i) / cols; F(c - 0.06, c + 0.06, D, D + 0.08, GLASS.y0, GLASS.y1); }
  for (let j = 1; j < rows; j++) { const y = GLASS.y0 + ((GLASS.y1 - GLASS.y0) * j) / rows; F(g0, g1, D, D + 0.08, y - 0.06, y + 0.06); }
  for (const [a, c] of [[g0 - 0.08, g0], [g1, g1 + 0.08]]) {
    for (let i = 0; i <= 2; i++) { const d = 0.05 + ((D - 0.05) * i) / 2; F(a, c, Math.max(0.02, d - 0.06), Math.min(D + 0.08, d + 0.06), GLASS.y0, GLASS.y1); }
    for (let j = 1; j < rows; j++) { const y = GLASS.y0 + ((GLASS.y1 - GLASS.y0) * j) / rows; F(a, c, 0.05, D, y - 0.06, y + 0.06); }
  }
}
