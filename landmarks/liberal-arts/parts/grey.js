// The grey wings' walls, drawn along the outline's own lines by one rule (panorama 72, close, on the east front;
// panorama 40 on the grey end of the north-west face): grey brick, a ground storey of windows, and over it three
// storeys of recessed loggias in pairs, each with a white railing across its front, a dark grey hood over it, and
// at its back a glass door beside a red panel. Faces no photograph shows are drawn by the same rule.
import { Boxes } from "../../kit/plan.js";
import { BACK, ENTRY, FLOORS, FOOT, LOGGIA, TOP, TOWER_TOP, WALL, pierced } from "./common.js";

const L = LOGGIA, F0 = FLOORS[0];

/** The loggias' places along a wall from s0 to s1: pairs, centred, as many as fit. Each [a, b, outer side]. */
function bays(s0, s1) {
  const pair = 2 * L.w + L.narrow, period = pair + L.wide, span = s1 - s0 - 2 * L.margin;
  const n = Math.floor((span + L.wide) / period);
  const out = [];
  if (n < 1) {
    if (span >= L.w) { const m = (s0 + s1) / 2; out.push([m - L.w / 2, m + L.w / 2, 1]); }
    return out;
  }
  let s = (s0 + s1) / 2 - (n * period - L.wide) / 2;
  for (let i = 0; i < n; i++, s += period) {
    out.push([s, s + L.w, -1], [s + L.w + L.narrow, s + pair, 1]);
  }
  return out;
}

/**
 * One wall's grey face from s0 to s1. `gap`: [a, b] along the wall where the ground storey has no windows of its own
 * (the entrance). `top`: the parapet's top.
 */
function greyFace(x, w, s0, s1, { gap = null, skip = null, top = TOP, only = null, slits = [] } = {}) {
  const bs = only ?? bays(s0, s1), holes = [];
  const ground = bs.filter(([a, b]) => !skip || b < skip[0] || a > skip[1]);
  const [g0, g1] = [F0 + 0.9, F0 + 3.5];
  for (const [a, b] of ground) holes.push([a, b, g0, g1]);
  for (const f of FLOORS.slice(1)) for (const [a, b] of bs) holes.push([a, b, f, f + L.head]);
  if (gap) holes.push([gap[0], gap[1], F0, F0 + 4.1]);
  const narrow = slits.flatMap(([a, b]) => FLOORS.map((f) => [a, b, f + 1.0, f + 3.2]));
  holes.push(...narrow);
  pierced(x, "brickTaupe", w, s0, s1, BACK, 0, FOOT, top, holes);
  for (const [a, b, y0, y1] of narrow) {
    x.add("glassPale", w.p, w, a, b, -0.34, -0.3, y0, y1);
    x.add("iron", w.p, w, a + 0.01, b - 0.01, -0.295, -0.24, (y0 + y1) / 2 - 0.04, (y0 + y1) / 2 + 0.04);
    x.add("grey", w.p, w, a - 0.05, b + 0.05, -0.3, 0.07, y0 - 0.08, y0 + 0.02);
  }
  // a pale string course at the first floor (panorama 72)
  x.add("grey", w.p, w, s0 + 0.02, s1 - 0.02, BACK + 0.1, 0.1, FLOORS[1] - 0.35, FLOORS[1] - 0.1);
  // the coping on the parapet (not on a tower)
  if (top === TOP) x.add("grey", w.p, w, s0, s1, BACK - 0.05, 0.05, TOP, TOP + 0.08);
  // the ground storey's windows: set 0.3 m back, a mullion and a transom, a grey sill
  for (const [a, b] of ground) {
    x.add("glassPale", w.p, w, a, b, -0.34, -0.3, g0, g1);
    const m = (a + b) / 2;
    x.add("iron", w.p, w, m - 0.04, m + 0.04, -0.295, -0.24, g0, g1);
    x.add("iron", w.p, w, a + 0.01, b - 0.01, -0.295, -0.24, g0 + 1.72, g0 + 1.8);
    x.add("grey", w.p, w, a - 0.05, b + 0.05, -0.3, 0.07, g0 - 0.08, g0 + 0.02);
  }
  // the loggias
  for (const f of FLOORS.slice(1)) {
    for (const [a, b, side] of bs) {
      const back = -L.depth;
      // at the back: a red panel on the pair's outer side, the glass door beside it
      const red = side < 0 ? [a, a + 0.8] : [b - 0.8, b];
      const glass = side < 0 ? [a + 0.8, b] : [a, b - 0.8];
      x.add("brick", w.p, w, red[0], red[1], back - 0.03, back + 0.03, f, f + L.head);
      x.add("glassPale", w.p, w, glass[0], glass[1], back - 0.02, back + 0.02, f, f + L.head);
      for (const s of [glass[0] + 0.05, glass[1] - 0.05, (glass[0] + glass[1]) / 2])
        x.add("iron", w.p, w, s - 0.04, s + 0.04, back + 0.03, back + 0.08, f, f + L.head);
      x.add("iron", w.p, w, glass[0] + 0.01, glass[1] - 0.01, back + 0.03, back + 0.08, f + 2.4, f + 2.48);
      // the white railing, a little behind the face
      x.add("paint", w.p, w, a + 0.02, b - 0.02, -0.14, -0.08, f + 0.02, f + L.rail);
      // the hood over the opening
      x.add("grey", w.p, w, a - 0.12, b + 0.12, -0.25, 0.22, f + L.head - 0.12, f + L.head + 0.14);
    }
  }
}

export function grey(b) {
  const x = new Boxes();
  const W = WALL;
  // the east front: between the south-east tower (10 m) and the north-east one (the last 11 m); the entrance's
  // opening behind the portal
  greyFace(x, W.east, 0, W.east.l - 11, { gap: [ENTRY.s - ENTRY.w / 2 + 2.2, ENTRY.s + ENTRY.w / 2 - 2.2], skip: [ENTRY.s - ENTRY.w / 2, ENTRY.s + ENTRY.w / 2] });
  greyFace(x, W.south, 0, W.south.l);
  greyFace(x, W.sw0, 0, W.sw0.l);
  greyFace(x, W.notchW, 0, W.notchW.l);
  greyFace(x, W.notchN, 0, W.notchN.l);
  greyFace(x, W.notchE, 0, W.notchE.l);
  greyFace(x, W.ne, 0, W.ne.l);
  // the west tower's north-west face (panorama 40): one column of loggias, then narrow windows
  const t0 = W.nw.l - 10;
  greyFace(x, W.nw, t0, W.nw.l, { top: TOWER_TOP, only: [[t0 + 1.0, t0 + 3.7, -1]], slits: [[t0 + 6.4, t0 + 7.2]] });
  greyFace(x, W.sw, 9, W.sw.l);
  // the court (nothing shows it): the grey wings' faces
  for (const k of ["cNE", "cE", "cS", "cSW"]) greyFace(x, W[k], 0, W[k].l);
  x.flush(b);
}
