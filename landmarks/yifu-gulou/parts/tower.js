// The tower (outline B, 逸夫馆Ⅱ区): eleven storeys of pale walls to a tall parapet. The long faces (south: 201, 202;
// north: 205, 206, 208, 209) are broad piers from the foot to the parapet with bays between them: in each bay a
// band at every floor standing out like a balcony's front, two windows a storey set back behind. The east end steps
// (201, 202, 210): the name wall, blank, stands forward; south of it, set back, a blank wall with a column of single
// windows at its north edge, and between the two, facing south, one bay like the long faces'. At its foot a deep
// band over a dark open ground storey (201, 202: a side door, steps and a ramp, not drawn). The west face, which no
// photograph shows, is blank with a column of windows on its middle, by the rule of the set-back east wall.
import {
  B, BACK, BAND, BAND_Y, Boxes, FL, FOOT, GLASS_D, HEAD, PARAPET, PIER, ROOF, WALL, glazing, inset, orient, prism,
  punched, wall,
} from "./common.js";

const W = "paint";
/** The rows of windows: storey k's from the top of its floor's band to HEAD under the next floor's band; the ground
 * storey's from 0.9 m. */
const row = (k) => [k === 0 ? 0.9 : FL[k] + BAND_Y[1], (k === 10 ? ROOF : FL[k + 1]) + BAND_Y[0] - HEAD];

/** A bay from s0 to s1 between two piers: the window wall with two windows a storey, the bands, the glass. `open`:
 * the ground storey is a dark open space instead (the east end's foot, 201, 202). */
function bay(x, w, s0, s1, { open = false } = {}) {
  const st = 0.45, win = (s1 - s0 - 3 * st) / 2;
  const cols = [[s0 + st, s0 + st + win], [s1 - st - win, s1 - st]];
  const holes = [];
  for (let k = open ? 1 : 0; k <= 10; k++) for (const [a, b] of cols) holes.push([a, b, ...row(k)]);
  if (open) holes.push([s0, s1, 0, FL[1] + BAND_Y[0]]);
  punched(x, w, { s0, s1, d0: BACK, d1: WALL, y0: FOOT, y1: ROOF, holes });
  for (let k = 1; k <= 10; k++) x.add(W, w.p, w, s0 - 0.05, s1 + 0.05, BACK, BAND, FL[k] + BAND_Y[0], FL[k] + BAND_Y[1]);
  x.add(W, w.p, w, s0 - 0.05, s1 + 0.05, BACK, BAND, ROOF + BAND_Y[0], PARAPET);
  for (const h of holes) if (h[1] - h[0] < 3) glazing(x, w, h, GLASS_D);
  if (open) x.add("void", w.p, w, s0 - 0.03, s1 + 0.03, -1.22, -1.14, 0.02, FL[1] + BAND_Y[0] + 0.05);
}

/** A long face of n bays between n + 1 piers, from s 0 to the wall's length. */
function longFace(x, w, n) {
  const bw = (w.l - (n + 1) * PIER) / n;
  for (let i = 0; i <= n; i++) {
    const s = i * (bw + PIER);
    x.add(W, w.p, w, s, s + PIER, BACK, 0, FOOT, PARAPET);
    if (i < n) bay(x, w, s + PIER, s + PIER + bw);
  }
}

/** A blank wall with a column of single windows 1.3 m wide from s0, one a storey (210), to the parapet or `top`. */
function blankWithColumn(x, w, s0, { top = PARAPET, open = null } = {}) {
  const holes = [];
  for (let k = 1; k <= 10; k++) holes.push([s0, s0 + 1.3, ...row(k)]);
  if (open) holes.push([open[0], open[1], 0, FL[1] + BAND_Y[0]]);
  punched(x, w, { d0: BACK, y0: FOOT, y1: top, holes });
  for (const h of holes) if (h[1] - h[0] < 3) glazing(x, w, h, GLASS_D, { lights: 1, transom: 0.7 });
  if (open) x.add("void", w.p, w, open[0] - 0.03, open[1] + 0.03, -1.22, -1.14, 0.02, FL[1] + BAND_Y[0] + 0.05);
}

export function tower(b) {
  const x = new Boxes();
  const [B0, B1, B2, B3, B4, B5, B6] = B;
  // the long faces: the south (39.8 m, six bays, 201) and the north (47.4 m, seven bays, 208)
  longFace(x, wall(B2, B3), 6);
  longFace(x, wall(B6, B1), 7);
  // the east end: the set-back wall (8.0 m) with its window column at its north edge and the open foot; the bay
  // between it and the name wall (7.7 m); the name wall itself is the name block's (crown.js)
  const r = wall(B3, B4);
  blankWithColumn(x, r, r.l - 1.6, { open: [0.6, r.l - 0.6] });
  const nb = wall(B4, B5);
  x.add(W, nb.p, nb, 0, PIER, BACK, 0, FOOT, PARAPET);
  x.add(W, nb.p, nb, nb.l - PIER, nb.l, BACK, 0, FOOT, PARAPET);
  bay(x, nb, PIER, nb.l - PIER, { open: true });
  // the deep band over the open foot, round the set-back wall and the bay (201, 202)
  for (const w of [r, nb]) x.add(W, w.p, w, 0, w.l, 0, 1.6, FL[1] - 0.1, FL[1] + 1.1);
  // the west face (not seen): blank, a column of windows on its middle
  const wf = wall(B1, B2);
  blankWithColumn(x, wf, wf.l / 2 - 0.65);
  x.flush(b);
  // the solid behind the walls and the roof inside the parapet
  const ring = orient(B);
  prism(b, inset(ring, 1.25), FOOT, ROOF, W);
  prism(b, inset(ring, 1.0), ROOF, ROOF + 0.12, "roofGrey");
}

