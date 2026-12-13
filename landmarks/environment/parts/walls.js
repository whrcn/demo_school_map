// The kinds of wall this building has, each drawn along a wall frame (common.js: wallS, wallN, wallW, wallE):
// x runs to the viewer's right, d out of the wall (the wall's face is d = 0), y up.
// A glass core stands GLASS_IN inside every wall (core.js); a window is a gap in the boxes in front of it.
import { FOOT, L, ROOF, PAR } from "./common.js";

// Each material's boxes are a few millimetres larger than the last one's, so that two materials never
// share a plane where their boxes meet.
const ORDER = ["stoneWarm", "brick", "brickTaupe", "renderGrey", "glass", "glassGreen", "iron", "glassPale", "finBrown", "claddingPale", "screenGrey", "roofGrey"];
const BACK = -0.62;

/** One box on the wall. */
export function put(B, w, m, x0, x1, d0, d1, y0, y1) {
  const e = (ORDER.indexOf(m) + 1) * 0.004;
  B.add(m, w.p, w, x0 - e, x1 + e, d0 - e, d1 + e, y0 - e, y1 + e);
}

/** The bay lines from x0 to x1, about `bay` apart. */
function lines(x0, x1, bay) {
  const n = Math.max(1, Math.round((x1 - x0) / bay));
  return { n, b: (x1 - x0) / n };
}

/** A wall of `m` with rows of windows: piers between the windows and a band at each floor. */
export function punched(B, w, x0, x1, y0, y1, { m = "stoneWarm", rows = 1, bay = 4, win = 2, sill = 1.0, head = 0.6, face = 0, bars = true } = {}) {
  const { n, b } = lines(x0, x1, bay), h = (y1 - y0) / rows, half = (b - win) / 2;
  for (let k = 0; k <= n; k++) {
    const c = x0 + k * b;
    put(B, w, m, Math.max(x0, c - half), Math.min(x1, c + half), BACK, face, y0, y1);
  }
  for (let r = 0; r <= rows; r++) put(B, w, m, x0, x1, BACK, face, r === 0 ? y0 : y0 + r * h - head, r === rows ? y1 : y0 + r * h + sill);
  if (!bars) return;
  // the window's frame: one upright in each window and one bar across each row
  for (let k = 0; k < n; k++) put(B, w, "iron", x0 + (k + 0.5) * b - 0.04, x0 + (k + 0.5) * b + 0.04, BACK, -0.48, y0, y1);
  for (let r = 0; r < rows; r++) put(B, w, "iron", x0, x1, BACK, -0.49, y0 + r * h + sill + 0.62 * (h - sill - head), y0 + r * h + sill + 0.62 * (h - sill - head) + 0.07);
}

/** The grey brick base: plain from FOOT up, with one row of windows between y0 and y1 when `windows`. */
export function base(B, w, x0, x1, { y0 = L[0], y1 = L[1], windows = true, m = "brickTaupe", bay = 4 } = {}) {
  put(B, w, m, x0, x1, BACK, -0.05, FOOT, y0 + 0.06);
  if (windows) punched(B, w, x0, x1, y0, y1, { m, bay, win: 1.9, sill: 1.1, head: 0.7, face: -0.05, bars: false });
  else put(B, w, m, x0, x1, BACK, -0.05, y0, y1);
}

/** The pale grid: piers and floor bands, and in each cell a red panel on the left and a window on the right. */
export function grid(B, w, x0, x1, y0, y1, rows, { bay = 4, red = 1.3, pier = 0.55, band = 0.6 } = {}) {
  const { n, b } = lines(x0, x1, bay), h = (y1 - y0) / rows;
  for (let k = 0; k <= n; k++) {
    const c = x0 + k * b;
    put(B, w, "stoneWarm", Math.max(x0, c - pier / 2), Math.min(x1, c + pier / 2), BACK, 0, y0, y1);
    if (k < n) {
      put(B, w, "brick", c + pier / 2 - 0.05, c + pier / 2 + red, BACK, -0.14, y0, y1);
      const mid = c + pier / 2 + red + (b - pier - red) / 2;
      put(B, w, "iron", mid - 0.04, mid + 0.04, BACK, -0.46, y0, y1);
      put(B, w, "iron", c + pier / 2 + red, c + pier / 2 + red + 0.07, BACK, -0.44, y0, y1);
    }
  }
  for (let r = 0; r <= rows; r++) {
    const f = y0 + r * h;
    put(B, w, "stoneWarm", x0, x1, BACK, 0, Math.max(y0, f - band / 2), Math.min(y1, f + band / 2));
    if (r === rows) break;
    put(B, w, "stoneWarm", x0, x1, BACK, -0.26, f, f + 1.15);                       // the band under the windows
    put(B, w, "iron", x0, x1, BACK, -0.47, f + 2.55, f + 2.62);                      // the bar across the windows
  }
}

/** A plain wall of `m`. */
export function plain(B, w, x0, x1, y0, y1, m = "stoneWarm", face = 0) {
  put(B, w, m, x0, x1, BACK, face, y0, y1);
}

/** A plain wall with upright slots: in each a red panel and a slit of window, floor by floor. */
export function slits(B, w, x0, x1, y0, y1, rows, { bay = 3.2, m = "stoneWarm" } = {}) {
  const { n, b } = lines(x0, x1, bay), h = (y1 - y0) / rows;
  for (let k = 0; k <= n; k++) {
    const c = x0 + k * b;
    put(B, w, m, Math.max(x0, c - (b - 1.1) / 2), Math.min(x1, c + (b - 1.1) / 2), BACK, 0, y0, y1);
    if (k < n) put(B, w, "brick", c + b / 2 - 0.6, c + b / 2 + 0.12, BACK, -0.16, y0, y1);
  }
  for (let r = 0; r <= rows; r++) put(B, w, m, x0, x1, BACK, 0, r === 0 ? y0 : y0 + r * h - 0.5, r === rows ? y1 : y0 + r * h + 0.7);
}

/** A glass curtain wall: glass, a pale band at each floor and fine uprights. */
export function curtain(B, w, x0, x1, y0, y1, rows, { g = "glassGreen", pale = "claddingPale", bay = 1.6, face = -0.1, band = 0.5 } = {}) {
  const { n, b } = lines(x0, x1, bay), h = (y1 - y0) / rows;
  put(B, w, g, x0, x1, BACK, face, y0, y1);
  for (let r = 0; r <= rows; r++) put(B, w, pale, x0, x1, BACK, face + 0.05, Math.max(y0, y0 + r * h - band / 2), Math.min(y1, y0 + r * h + band / 2));
  for (let k = 0; k <= n; k++) put(B, w, pale, Math.max(x0, x0 + k * b - 0.04), Math.min(x1, x0 + k * b + 0.04), BACK, face + 0.07, y0, y1);
}

/** The parapet on top of a wall. */
export function cap(B, w, x0, x1, m = "stoneWarm", y1 = PAR, out = 0) {
  put(B, w, m, x0, x1, -0.35, out, ROOF - 0.3, y1);
}

/**
 * A projecting frame: two fins, a top beam and a bottom slab standing `out` in front of the wall, and inside it
 * `screens` upright red brick screens with a window between each two. Floor slabs run behind the screens.
 */
export function framed(B, w, x0, x1, y0, y1, rows, { screens = 5, top = 1.0, out = 1.2, fin = 0.7, m = "stoneWarm", red = "brick", wall = "stoneWarm", fronts = null } = {}) {
  const h = (y1 - y0) / rows;
  put(B, w, m, x0, x0 + fin, BACK, out, y0 - 0.5, y1 + top);
  put(B, w, m, x1 - fin, x1, BACK, out, y0 - 0.5, y1 + top);
  put(B, w, m, x0, x1, BACK, out, y1 - 0.4, y1 + top);
  put(B, w, m, x0, x1, BACK, out, y0 - 0.5, y0);
  const a = x0 + fin, c = x1 - fin, unit = (c - a) / (2 * screens - 1);
  if (red) for (let k = 0; k < screens; k++) put(B, w, red, a + 2 * k * unit, a + (2 * k + 1) * unit, BACK, out - 0.25, y0, y1 - 0.4);
  for (let r = 0; r < rows; r++) {
    const f = y0 + r * h;
    put(B, w, wall, a, c, BACK, 0, f - 0.1, f + 0.95);
    if (r > 0) put(B, w, m, a, c, 0, out - 0.3, f - 0.18, f);
    if (fronts) put(B, w, fronts, a, c, out - 0.5, out - 0.4, f + 0.05, f + 1.05);
  }
  // uprights in the windows, behind the screens
  if (red) for (let k = 0; k < 2 * screens - 1; k++) put(B, w, "iron", a + (k + 0.5) * unit - 0.04, a + (k + 0.5) * unit + 0.04, BACK, -0.47, y0, y1 - 0.4);
}

/** Square columns in front of a wall, from y0 to y1, at the given places along it. */
export function columns(B, w, xs, y0, y1, { size = 0.6, out = 1.15, m = "stoneWarm" } = {}) {
  for (const x of xs) put(B, w, m, x - size / 2, x + size / 2, out - size, out, y0, y1);
}
