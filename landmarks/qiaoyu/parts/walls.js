// The walls, drawn along the outline's own lines by a few rules read from the photographs.
// - The four-storey wings (panorama 7 on every court face, 72 on the north-west face, 55 on the main front): grey brick
//   from the foot to the parapet; in the three upper storeys shallow loggias in pairs, each with a red panel on its
//   outer side, glass in dark frames, a white perforated rail across its front and a dark grey hood over its head; in
//   the ground storey windows under them with the red panel and the hood.
// - The south wing east of the passage (panorama 7): the same brick and pairs, plain windows without rails.
// - The two towers of the main front (55, 72): smooth grey walls; the A5 tower with a column of loggias and a red
//   strip beside the passage, the A4 tower with narrow windows and a red panel high on the main front.
// - The east wing (panorama 7): a brick ground storey with red piers, standing back under a glazed upper storey on the
//   court side.
// Faces no photograph shows (the south face, the east wing's outer faces, the west wing's north-east end) are drawn
// by the same rules.
import { Boxes } from "../../kit/plan.js";
import {
  A10, BACK, E1, E_BACK, E_BAND, E_MID, E_ROOF, E_UP, FLOORS, FOOT, G_HEAD, G_SILL, HEAD, N_E, PARAPET, PE, PIER, PORTAL, PW, RAIL, RED, ROOF, S_E,
  S4A, SILL, T4_CUT, T5_SW, TOWER4, TOWER5, TOWER_TOP, W, WIN, WING, onX, pairs, pierced, wall,
} from "./common.js";

/** A loggia of an upper storey whose floor is at f, from a to b along w; its red panel on the left (a) or right. */
function loggia(x, w, a, b, f, redLeft, rail = true) {
  const p = w.p, y0 = f + SILL, y1 = f + HEAD;
  const [g0, g1] = redLeft ? [a + RED - 0.02, b + 0.02] : [a - 0.02, b - RED + 0.02];
  if (redLeft) x.add("frameRed", p, w, a - 0.02, a + RED, -1.0, -0.9, y0 - 0.03, y1 + 0.03);
  else x.add("frameRed", p, w, b - RED, b + 0.02, -1.0, -0.9, y0 - 0.03, y1 + 0.03);
  x.add("glass", p, w, g0, g1, -0.98, -0.94, y0 - 0.02, y1 + 0.02);
  const m = (g0 + g1) / 2;
  x.add("iron", p, w, m - 0.04, m + 0.04, -0.93, -0.88, y0 - 0.04, y1 + 0.04);
  x.add("iron", p, w, g0 + 0.01, g1 - 0.01, -0.93, -0.88, y1 - 0.62, y1 - 0.56);
  if (rail) x.add("paint", p, w, a + 0.05, b - 0.05, -0.14, -0.08, y0 + 0.02, y0 + RAIL);
  x.add("screenGrey", p, w, a - 0.1, b + 0.1, -0.1, 0.4, y1 + 0.02, y1 + 0.16);
}

/** A plain window from a to b, y0 to y1, its red panel on one side (or none), a hood over it. */
function windowAt(x, w, a, b, y0, y1, red = null, hood = true) {
  const p = w.p;
  let g0 = a - 0.02, g1 = b + 0.02;
  if (red === "left") { x.add("frameRed", p, w, a - 0.02, a + RED, -0.5, -0.4, y0 - 0.03, y1 + 0.03); g0 = a + RED - 0.02; }
  if (red === "right") { x.add("frameRed", p, w, b - RED, b + 0.02, -0.5, -0.4, y0 - 0.03, y1 + 0.03); g1 = b - RED + 0.02; }
  x.add("glass", p, w, g0, g1, -0.46, -0.42, y0 - 0.02, y1 + 0.02);
  const m = (g0 + g1) / 2;
  if (g1 - g0 > 1.2) x.add("iron", p, w, m - 0.04, m + 0.04, -0.41, -0.36, y0 - 0.04, y1 + 0.04);
  x.add("iron", p, w, g0 + 0.01, g1 - 0.01, -0.41, -0.36, y1 - 0.6, y1 - 0.54);
  if (hood) x.add("screenGrey", p, w, a - 0.1, b + 0.1, -0.1, 0.35, y1 + 0.02, y1 + 0.15);
}

/** The openings of a face of pairs: for each storey i and each pair at c, the two openings [a, b, f, i, left]. */
function openings(centres, singles, skip) {
  const out = [];
  FLOORS.forEach((f, i) => {
    for (const c of centres) {
      if (skip(c, i)) continue;
      out.push({ a: c - PIER / 2 - WIN, b: c - PIER / 2, f, i, left: true });
      out.push({ a: c + PIER / 2, b: c + PIER / 2 + WIN, f, i, left: false });
    }
    for (const [c, left] of singles) if (!skip(c, i)) out.push({ a: c - WIN / 2, b: c + WIN / 2, f, i, left });
  });
  return out;
}

/**
 * One face of a four-storey wing along w from s0 to s1, in brick to the parapet. `kind`: "loggia" (the west wing) or
 * "window" (the south wing). `cs`: the pairs' centres (by default centred), `singles`: [centre, red on the left]
 * of single openings; `skip(c, i)`: true where storey i has no opening at c; `ground`: false for no ground-storey
 * windows; `holes`: more openings in the brick; `y0`: where the brick begins (default FOOT).
 */
function face(x, w, s0, s1, { kind = "loggia", cs = null, singles = [], skip = () => false, ground = true, holes = [], y0 = FOOT } = {}) {
  const open = openings(cs ?? pairs(s0, s1), singles, (c, i) => skip(c, i) || (i === 0 && !ground));
  const upper = kind === "loggia" ? [SILL, HEAD] : [0.9, HEAD];
  const cut = open.map(({ a, b, f, i }) => (i === 0 ? [a, b, f + G_SILL, f + G_HEAD] : [a, b, f + upper[0], f + upper[1]]));
  pierced(x, "brickTaupe", w, s0, s1, BACK, 0, y0, PARAPET, [...cut, ...holes]);
  for (const o of open) {
    if (o.i === 0) windowAt(x, w, o.a, o.b, o.f + G_SILL, o.f + G_HEAD, o.left ? "left" : "right");
    else if (kind === "loggia") loggia(x, w, o.a, o.b, o.f, o.left);
    else windowAt(x, w, o.a, o.b, o.f + 0.9, o.f + HEAD, o.left ? "left" : "right");
  }
}

/** A tall narrow window of the towers (panorama 72), centred at c, from y0 to y1: glass in a dark frame. */
function narrow(x, w, c, y0, y1) {
  x.add("glass", w.p, w, c - 0.47, c + 0.47, -0.46, -0.42, y0 - 0.02, y1 + 0.02);
  x.add("iron", w.p, w, c - 0.04, c + 0.04, -0.41, -0.36, y0 - 0.04, y1 + 0.04);
  x.add("iron", w.p, w, c - 0.45, c + 0.45, -0.41, -0.36, y1 - 0.55, y1 - 0.5);
}

/** A tower's face in its smooth grey (`grey`), from s0 to s1, with narrow windows at the centres `cs` in every storey over the
 * ground and up to the fifth, `holes` more openings. */
function towerFace(x, w, s0, s1, cs = [], holes = [], top = TOWER_TOP) {
  const storeys = [...FLOORS, ROOF].filter((f) => f + 3 < top).map((f, i) => (i === 0 ? [1.0, 3.4] : [f + 0.8, f + 2.85]));
  const open = [];
  for (const c of cs) for (const [y0, y1] of storeys) open.push([c - 0.45, c + 0.45, y0, y1]);
  pierced(x, "grey", w, s0, s1, BACK, 0, FOOT - 0.05, top, [...open, ...holes]);
  for (const [a, b, y0, y1] of open) narrow(x, w, (a + b) / 2, y0, y1);
}

export function walls(b) {
  const x = new Boxes();

  // ---- the west wing and its turn, four storeys of loggias ----
  // the court face A0 to A1 (panorama 7): a glazed ground storey (entrance.js), a tall stair window at its south end
  const w0 = W[0];
  const stair = [0.5, 1.9];
  face(x, w0, 0, w0.l, { cs: pairs(stair[1], w0.l, { margin: 0.6 }), ground: false, holes: [[stair[0], stair[1], 4.6, ROOF - 0.6], [2.4, w0.l - 0.7, 0, 3.95]] });
  x.add("glass", w0.p, w0, stair[0] - 0.02, stair[1] + 0.02, -0.5, -0.46, 4.58, ROOF - 0.58);
  for (let y = 5.4; y < ROOF - 0.8; y += 0.9) x.add("iron", w0.p, w0, stair[0], stair[1], -0.45, -0.4, y - 0.03, y + 0.03);
  // the court face A1 to A2, the north-east end, the north-west face as far as the A4 tower (panoramas 7 and 72)
  face(x, W[1], 0, W[1].l);
  face(x, W[2], 0, W[2].l);
  face(x, W[3], 0, W[3].l - T4_CUT);
  // the short court face from the passage to A0, plain brick
  const w10 = W[10];
  pierced(x, "brickTaupe", w10, onX(w10, PW), w10.l, BACK, 0, FOOT, PARAPET);
  // the main front between the towers (panorama 55): one pair over the portal, a single loggia on each side; the
  // portal's two storeys have none (entrance.js)
  const w4 = W[4], s4a = S4A, s4b = w4.l - T5_SW, pc = (s4a + s4b) / 2;
  face(x, w4, s4a, s4b, {
    cs: [pc], singles: [[s4a + 2.2, true], [s4b - 2.2, false]],
    skip: (c, i) => i < 2 && Math.abs(c - pc) < PORTAL.w / 2,
  });
  // the wing's side on the passage (panorama 7: plain, narrow windows)
  const wp = wall(WING[10], WING[0]);
  const pm = wp.l / 2;
  const slots = [...FLOORS].map((f) => [pm - 0.45, pm + 0.45, f + 0.8, f + 2.85]);
  pierced(x, "brickTaupe", wp, 0, wp.l, BACK, 0, FOOT, PARAPET, slots);
  for (const [a, , y0, y1] of slots) narrow(x, wp, a + 0.45, y0, y1);

  // ---- the towers ----
  // A4 (panorama 72): narrow windows on the cut corner and the main front, a red panel high on the main front near
  // where its name is (not drawn)
  const t4c = wall(TOWER4[0], TOWER4[1]), t4sw = wall(TOWER4[1], TOWER4[2]);
  towerFace(x, t4c, 0, t4c.l, [t4c.l / 3, (2 * t4c.l) / 3]);
  const panel = [3.0, 5.4, ROOF + 0.6, TOWER_TOP - 1.2];
  towerFace(x, t4sw, 0, t4sw.l, [7.6], [panel]);
  x.add("frameRed", t4sw.p, t4sw, panel[0] - 0.02, panel[1] + 0.02, -0.42, -0.32, panel[2] - 0.02, panel[3] + 0.02);
  // A5 (panorama 55): its lit west face plain; its south face with a column of loggias and a red strip by the passage
  const t5w = wall(TOWER5[0], TOWER5[1]), t5s = wall(TOWER5[1], TOWER5[2]), t5p = wall(TOWER5[2], TOWER5[3]);
  towerFace(x, t5w, 0, t5w.l);
  const lc = t5s.l - 3.6, strip = [t5s.l - 1.3, t5s.l - 0.1, 0.4, TOWER_TOP - 0.7];
  const logs = FLOORS.slice(1).concat([ROOF]).map((f) => [lc - 0.9, lc + 0.9, f + SILL, f + HEAD]);
  towerFace(x, t5s, 0, t5s.l, [], [...logs, strip]);
  for (const [a, b, y0] of logs) loggia(x, t5s, a, b, y0 - SILL, false);
  x.add("frameRed", t5s.p, t5s, strip[0] - 0.02, strip[1] + 0.02, -0.5, -0.4, strip[2] - 0.02, strip[3] + 0.02);
  towerFace(x, t5p, 1.3, t5p.l);

  // ---- the south wing east of the passage: pairs of plain windows (panorama 7) ----
  const w5 = W[5], w6 = W[6], sE1 = onX(w6, E1[0]);
  face(x, w5, onX(w5, PE), w5.l, { kind: "window" });
  face(x, w6, 0, sE1, { kind: "window" });
  face(x, w10, 0, onX(w10, PE), { kind: "window" });
  // its side over the east wing's roof: brick, the top storey's windows
  const we = wall(E1, A10);
  face(x, we, 0, we.l, { kind: "window", skip: (c, i) => i < 3, y0: E_ROOF - 0.1 });
  // its side on the passage (panorama 7: smooth grey, a column of windows)
  const ws = wall(N_E, S_E);
  towerFace(x, ws, 1.3, ws.l - 1.3, [ws.l / 2], [], PARAPET - 0.03);

  // ---- the east wing (panorama 7) ----
  // bays 4 m apart: in the ground storey a window, in the first a loggia behind a white rail, red jambs between them;
  // on the court face these two storeys stand E_BACK back under the glazed top storey; a pale slab under it, the top
  // storey glazed all along in a grid of dark frames
  const east = [[w6, sE1, w6.l, 0], [W[7], 0, W[7].l, 0], [W[8], 0, W[8].l, 0], [W[9], 0, W[9].l, E_BACK]];
  for (const [w, s0, s1, back] of east) {
    const n = Math.max(1, Math.round((s1 - s0) / 4.0)), bay = (s1 - s0) / n;
    const holes = [];
    for (let k = 0; k < n; k++) {
      const a = s0 + k * bay + 0.65, c = s0 + (k + 1) * bay - 0.65;
      holes.push([a, c, 0.6, E_MID - 0.6], [a, c, E_MID + 0.25, E_BAND - 0.3]);
    }
    pierced(x, "brickTaupe", w, s0, s1, BACK - back, -back, FOOT, E_BAND, holes);
    holes.forEach(([a, c, y0, y1], k) => {
      const deep = k % 2 ? 0.9 : 0.46;
      x.add("glass", w.p, w, a - 0.02, c + 0.02, -back - deep, -back - deep + 0.04, y0 - 0.02, y1 + 0.02);
      x.add("iron", w.p, w, a, c, -back - deep + 0.05, -back - deep + 0.1, y1 - 0.9, y1 - 0.84);
      if (k % 2) x.add("paint", w.p, w, a + 0.05, c - 0.05, -back - 0.14, -back - 0.08, y0 + 0.02, y0 + RAIL);
    });
    for (let k = 1; k < n; k++) x.add("frameRed", w.p, w, s0 + k * bay - 0.3, s0 + k * bay + 0.3, -back - 0.02, -back + 0.08, 0.0, E_BAND - 0.05);
    x.add("claddingPale", w.p, w, s0, s1 + 0.02, -1.27, 0, E_BAND, E_UP);
    x.add("glassPale", w.p, w, s0, s1, -0.34, -0.28, E_UP, E_ROOF);
    const m = Math.max(1, Math.round((s1 - s0) / 1.6));
    for (let k = 1; k < m; k++) x.add("iron", w.p, w, s0 + (k * (s1 - s0)) / m - 0.04, s0 + (k * (s1 - s0)) / m + 0.04, -0.28, -0.2, E_UP, E_ROOF - 0.01);
    for (const y of [E_UP + 1.1, E_UP + 2.4]) x.add("iron", w.p, w, s0, s1, -0.28, -0.22, y - 0.04, y + 0.04);
  }
  x.flush(b);
}

