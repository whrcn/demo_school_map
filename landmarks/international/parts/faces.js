// The walls' faces, drawn along the outline's own lines by two rules: the grey brick storeys (bands of glazing
// between flush spandrels, across them projecting brick piers with a block at each one's foot, a red edge under the
// block, the piers of each band half a bay along from the next band's: panoramas 77, 23, 26, 88) and the red brick
// podium (a ground storey of louvred windows under a tall red band, then a dark glass strip set back under the
// grey: panoramas 77, 26, 88), with its rounded north-west corner.
import { Boxes, frameOf } from "../../kit/plan.js";
import {
  BAY, CORE, ENTRY, FLOORS, FOOT, HEAD, LOW_FLOORS, LOW_ROOF, LOW_TOP, PODIUM, RECESS, RED_BACK, RED_OUT, SILL,
  ROUND, TAUPE_BACK, TOP, UPPER, WALL, roundCorner,
} from "./common.js";

/** The windows of a storey whose floor is f: its sill and head. The ground storey's sill is lower. */
const row = (f, k) => (k === 0 ? [f + 0.55, f + HEAD] : [f + SILL, f + HEAD]);

/** The margin at each end of a wall: the corner's flush brick. */
const M = 0.7;
/** The projecting brick: piers PW wide standing PROUD of the wall, each with a block at its foot that runs BLOCK
 * past the pier's side (panorama 77's close view: piers about 1.2 m wide, blocks about 2.3 m wide). */
const PW = 1.2, PROUD = 0.32, BLOCK = 1.1;

/**
 * The grey brick storeys of one wall, from s0 to s1 along it, from y0 to top (panoramas 77, 23, 26). Each storey
 * is a band of glazing between flush brick spandrels. Across each band stand projecting brick piers, one a bay;
 * a pier runs from the spandrel under its band to the one over it, with a block at its foot that fills the
 * spandrel under it and runs on past one side, a red edge under the block. The piers of one band stand half a
 * bay along from those of the bands over and under it: the woven look of the photographs. Between the piers the
 * glazing: a wide window of six panes and a narrow light beside it.
 */
function grey(x, w, wi, { y0, top, floors, s0 = 0, s1 = w.l }) {
  const span = s1 - s0 - 2 * M - PW, n = Math.max(1, Math.round(span / BAY)), bay = span / n;
  const rows = floors.map(([f, k]) => row(f, k));
  const first = s0 + M + PW / 2;
  // the flush brick: the spandrels between the bands, the corners' brick beside each band
  let y = y0;
  for (const [a, c] of rows) {
    x.add("brickTaupe", w.p, w, s0, s1, TAUPE_BACK, 0, y, a);
    x.add("brickTaupe", w.p, w, s0, s0 + M, TAUPE_BACK, 0, a, c);
    x.add("brickTaupe", w.p, w, s1 - M, s1, TAUPE_BACK, 0, a, c);
    y = c;
  }
  x.add("brickTaupe", w.p, w, s0, s1, TAUPE_BACK, 0, y, top);
  for (const [r, [a, c]] of rows.entries()) {
    const below = r > 0 ? rows[r - 1][1] : y0, above = r + 1 < rows.length ? rows[r + 1][0] : top - 0.05;
    // this band's piers: at each bay's edge, or (every other band) in each bay's middle
    const ps = [];
    if (r % 2 === 0) for (let j = 0; j <= n; j++) ps.push(first + j * bay);
    else for (let j = 0; j < n; j++) ps.push(first + (j + 0.5) * bay);
    for (const p of ps) {
      x.add("brickTaupe", w.p, w, p - PW / 2, p + PW / 2, TAUPE_BACK, PROUD, Math.max(y0, below + 0.05), above);
      // the block at its foot, running on past its east or west side (by the bay's place, alternately)
      const right = (Math.round((p - first) / bay * 2) + r) % 4 < 2;
      const u = right ? p - PW / 2 : Math.max(s0 + M, p - PW / 2 - BLOCK), v = right ? Math.min(s1 - M, p + PW / 2 + BLOCK) : p + PW / 2;
      const b0 = Math.max(y0, below + 0.02);
      if (a - b0 > 0.3) {
        x.add("brickTaupe", w.p, w, u, v, 0, PROUD - 0.02, b0, a);
        if (b0 > 0.5) x.add("paintRed", w.p, w, u + 0.02, v - 0.02, PROUD - 0.12, PROUD - 0.01, b0 - 0.03, b0 + 0.03);
      }
    }
    // the glazing between the piers (and between the end piers and the corners' brick)
    const edges = [s0 + M, ...ps.flatMap((p) => [p - PW / 2, p + PW / 2]), s1 - M];
    for (let i = 0; i + 1 < edges.length; i += 2) {
      const u = edges[i], v = edges[i + 1];
      if (v - u < 0.3) continue;
      x.add("glassPale", w.p, w, u, v, -(CORE + 0.06), -CORE, a, c);
      const frame = (s0_, s1_, y0_, y1_) => x.add("iron", w.p, w, s0_, s1_, -(CORE + 0.02), -(CORE - 0.05), y0_, y1_);
      // a narrow light at one end, then the wide window with a mullion and two transoms
      const light = v - u > 2.4 ? 0.6 : 0, lw = (r + i / 2 + wi) % 2 ? u + light : v - light;
      if (light) frame(lw - 0.04, lw + 0.04, a + 0.01, c - 0.01);
      const wu = light && lw === u + light ? lw : u, wv = light && lw !== u + light ? lw : v;
      if (wv - wu > 1.2) frame((wu + wv) / 2 - 0.03, (wu + wv) / 2 + 0.03, a + 0.01, c - 0.01);
      for (const t of [0.3, 0.65]) frame(u + 0.01, v - 0.01, a + t * (c - a) - 0.03, a + t * (c - a) + 0.03);
    }
  }
}

/** The louvred ground storey's band: from LOUVRE[0] to LOUVRE[1]. */
const LOUVRE = [0.9, 3.6];

/**
 * The red brick podium of one wall, from s0 to s1 along it: brick from FOOT to PODIUM, its face RED_OUT proud of
 * the outline, with the ground storey's band of louvred windows between brick piers about 15 m apart (no piers
 * when `piers` is false: the rounded corner's short stretches); `gaps`: openings [a, b, head] along the wall where
 * a door is (no brick under head). Over it, a grey ledge on the podium and the dark glass strip's mullions RECESS
 * back; `soffit`: from where to where along the wall the grey soffit under the brick storeys runs (none: null).
 */
function red(x, w, { s0, s1, gaps = [], piers = true, soffit = null }) {
  const free = (a, b) => {
    // the stretches of [a, b] outside the gaps
    let out = [[a, b]];
    for (const [g0, g1] of gaps) out = out.flatMap(([p, q]) => (g1 <= p || g0 >= q ? [[p, q]] : [[p, Math.min(q, g0)], [Math.max(p, g1), q]].filter(([u, v]) => v - u > 0.01)));
    return out;
  };
  // the brick under and over the louvred band; over a gap, from its head
  for (const [a, b] of free(s0, s1)) {
    x.add("brick", w.p, w, a, b, RED_BACK, RED_OUT, FOOT - 0.05, LOUVRE[0]);
    x.add("brick", w.p, w, a, b, RED_BACK, RED_OUT, LOUVRE[1], PODIUM);
  }
  for (const [g0, g1, head] of gaps) x.add("brick", w.p, w, g0, g1, RED_BACK, RED_OUT, head, PODIUM);
  // the louvred band: piers about 15 m apart and beside each gap; louvres and posts between
  const ps = [];
  if (piers) {
    const n = Math.max(1, Math.round((s1 - s0) / 15)), step = (s1 - s0) / n;
    for (let i = 0; i <= n; i++) ps.push(s0 + i * step);
  }
  for (const [g0, g1] of gaps) ps.push(g0 - 0.4, g1 + 0.4);
  for (const p of ps) {
    const a = Math.max(s0, p - 0.4), b = Math.min(s1, p + 0.4);
    for (const [u, v] of free(a, b)) x.add("brick", w.p, w, u, v, RED_BACK, RED_OUT, LOUVRE[0] - 0.01, LOUVRE[1] + 0.01);
  }
  for (const [a, b] of free(s0, s1)) {
    if (b - a < 1.0) continue;
    // eight thin louvres across the band, held by slender posts about 1.4 m apart (panoramas 26, 77, 88)
    for (let j = 0; j < 8; j++) {
      const y = LOUVRE[0] + 0.2 + (j * (LOUVRE[1] - LOUVRE[0] - 0.4)) / 7;
      x.add("frameRed", w.p, w, a + 0.05, b - 0.05, -0.16, -0.1, y - 0.025, y + 0.025);
    }
    const m = Math.max(1, Math.round((b - a) / 1.4));
    for (let i = 1; i < m; i++) {
      const s = a + (i * (b - a)) / m;
      x.add("frameRed", w.p, w, s - 0.025, s + 0.025, -0.22, -0.11, LOUVRE[0], LOUVRE[1]);
    }
  }
  // the ledge on the podium and the dark glass strip's mullions over it
  x.add("grey", w.p, w, s0 + 0.05, s1 - 0.05, -(RECESS + 0.05), -0.3, PODIUM - 0.28, PODIUM - 0.05);
  const k = Math.max(1, Math.round((s1 - s0) / 1.2));
  for (let i = 1; i < k; i++) {
    const s = s0 + (i * (s1 - s0)) / k;
    x.add("iron", w.p, w, s - 0.04, s + 0.04, -RECESS, -(RECESS - 0.12), PODIUM - 0.05, UPPER - 0.15);
  }
  // the soffit under the brick storeys, standing a little proud (panorama 77 shows a light edge there)
  if (soffit) x.add("grey", w.p, w, soffit[0], soffit[1], -(RECESS + 0.05), 0.15, UPPER - 0.15, UPPER + 0.1);
}

/** The tall part's storeys: [floor, index from the ground storey]. */
const ALL = FLOORS.map((f, k) => [f, k]);
const UPPERS = ALL.slice(2);

export function faces(b) {
  const x = new Boxes();
  const W = WALL;
  // the red podium: west front (with the main entrance and the side door), north end, the court's two faces
  const E = RED_OUT;
  red(x, W.north, { s0: -E, s1: W.north.l - ROUND, soffit: [-0.15, W.north.l + 0.15] });
  red(x, W.west, { s0: ROUND, s1: W.west.l - 0.65, soffit: [-0.15, W.west.l - 0.65], gaps: [[ENTRY.s - ENTRY.w / 2, ENTRY.s + ENTRY.w / 2, ENTRY.head], [ENTRY.side[0], ENTRY.side[1], 3.0]] });
  red(x, W.court, { s0: 0, s1: W.court.l + E, soffit: [0.55, W.court.l + 0.15] });
  red(x, W.inner, { s0: -E, s1: W.inner.l + E, soffit: [-0.15, W.inner.l + 0.15] });
  // the rounded north-west corner, in short straight stretches
  const arc = roundCorner(ROUND);
  for (let k = 0; k + 1 < arc.length; k++) {
    const w = { p: arc[k], q: arc[k + 1], ...frameOf(arc[k], arc[k + 1]) };
    red(x, w, { s0: -0.02, s1: w.l + 0.02, piers: false });
  }
  // where the west front's podium stops short of the south-west corner, the grey brick turns the corner
  x.add("brickTaupe", W.west.p, W.west, W.west.l - 0.65, W.west.l, -(RECESS + 0.1), 0, PODIUM - 0.35, UPPER + 0.1);
  x.add("brickTaupe", W.west.p, W.west, W.west.l - 0.65, W.west.l, TAUPE_BACK, 0, FOOT, PODIUM);
  // the grey storeys over the podium, and the south face's, which is grey to the ground (panorama 23)
  grey(x, W.north, 0, { y0: UPPER, top: TOP, floors: UPPERS });
  grey(x, W.west, 1, { y0: UPPER, top: TOP, floors: UPPERS });
  grey(x, W.south, 2, { y0: FOOT, top: TOP, floors: ALL });
  grey(x, W.cut, 3, { y0: LOW_ROOF, top: TOP, floors: UPPERS });
  grey(x, W.court, 4, { y0: UPPER, top: TOP, floors: UPPERS });
  grey(x, W.inner, 5, { y0: UPPER, top: TOP, floors: UPPERS });
  // the low part: two grey storeys
  const lows = LOW_FLOORS.map((f, k) => [f, k]);
  grey(x, W.lowSouth, 6, { y0: FOOT, top: LOW_TOP, floors: lows });
  grey(x, W.lowEast, 7, { y0: FOOT, top: LOW_TOP, floors: lows });
  grey(x, W.lowNorth, 8, { y0: FOOT, top: LOW_TOP, floors: lows, s1: W.lowNorth.l + 0.3 });
  x.flush(b);
}
