// The faces' rule, as the court's faces show it (panoramas 47, 25, 46, 34): storey after storey, a band of brick
// between the rows of openings; in each bay a wide window over a red panel, a narrow brick pier, a tall slit
// window, brick. The windows stand back in the wall with a pale frame. Stretches can be open (dark undercrofts
// and pilotis behind piers) or blank.
import { BAY, cut, FOOT, HEAD, LEVELS, MID, RED, SILL, SKIN, SLIT, STOREY, TOP, WIDE } from "./common.js";

/** A flat face on the wall W at depth d (negative: inside the outline), from s0 to s1 and y0 to y1, facing out. */
export function face(bx, mat, W, s0, s1, d, y0, y1) {
  const P = (s, y) => [W.p[0] + s * W.t[0] + d * W.n[0], y, W.p[1] + s * W.t[1] + d * W.n[1]];
  bx.quad(mat, P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1));
}

/** Whether the corner between walls a and b (b follows a) stands out (convex). */
export const convex = (a, b) => a.t[0] * b.t[1] - a.t[1] * b.t[0] < 0;

/** A window w wide from s, from y0 to y1, set back: the pale frame, the glass inside it. Optional mullion. */
function window(bx, W, s, w, y0, y1, mullion) {
  face(bx, "claddingPale", W, s, s + w, -0.36, y0, y1);
  face(bx, "glass", W, s + 0.07, s + w - 0.07, -0.32, y0 + 0.07, y1 - 0.07);
  if (mullion) face(bx, "claddingPale", W, s + w / 2 - 0.04, s + w / 2 + 0.04, -0.28, y0 + 0.07, y1 - 0.07);
}

/**
 * The brick face of wall W from storey k0 to k1. Options:
 *  foot, top: the face's lowest and highest y (bands below the first row and above the last).
 *  ext0, ext1: how far the bands run past the wall's ends (out at convex corners).
 *  open: [{ s0, s1, k }]: stretches of storey k left open behind piers (the core, dark, shows through).
 *  blank: [[s0, s1]]: stretches of plain brick in every storey.
 *  piers: the spacing of the piers in open stretches.
 *  mat: the wall's material; punched: single windows in plain bays (the east building's outer faces).
 */
export function brickFace(bx, W, o = {}) {
  const { k0 = 0, k1 = LEVELS - 1, foot = FOOT, top = TOP, ext0 = 0, ext1 = 0, open = [], blank = [], piers = 7.8, mat = "brickTaupe", punched = false } = o;
  const brick = (s0, s1, y0, y1, d0 = -SKIN) => y1 > y0 + 1e-3 && s1 > s0 + 1e-3 && bx.add(mat, W.p, W, s0, s1, d0, 0, y0, y1);
  const opens = (k) => open.filter((x) => x.k === k).map((x) => [x.s0, x.s1]);
  // a stretch open in two storeys one over the other is one opening: no band between them
  const goesOn = (k, [a, b]) => open.some((x) => x.k === k && x.s0 === a && x.s1 === b);
  // the bands: under each row of openings (down to the floor where the storey is open), and over the last
  for (let k = k0; k <= k1; k++) {
    const y0 = k === k0 ? foot : (k - 1) * STOREY + HEAD, y1 = k * STOREY + SILL;
    for (const [a, b] of cut(-ext0, W.l + ext1, opens(k))) brick(a, b, y0, y1);
    for (const h of opens(k)) if (!goesOn(k - 1, h)) brick(h[0], h[1], y0, k * STOREY);
  }
  brick(-ext0, W.l + ext1, k1 * STOREY + HEAD, top);
  // each storey's row
  for (let k = k0; k <= k1; k++) {
    const y = k * STOREY, ys = y + SILL, yh = y + HEAD;
    for (const h of opens(k)) {
      const [a, b] = h, n = Math.max(1, Math.round((b - a) / piers)), y1 = goesOn(k + 1, h) ? (k + 1) * STOREY : yh;
      for (let j = 0; j <= n; j++) {
        const s = a + ((b - a) * j) / n;
        brick(Math.max(a, s - 0.4), Math.min(b, s + 0.4), y, y1, -SKIN - 0.4);
      }
    }
    for (const [a, b] of cut(0, W.l, [...opens(k), ...blank])) row(bx, W, a, b, ys, yh, brick, punched, mat);
    for (const [a, b] of blank) brick(Math.max(0, a), Math.min(W.l, b), ys, yh);
    // the corners the bands run past are filled in each row too
    const free = (s) => !opens(k).some(([a, b]) => a <= s + 1e-6 && b >= s - 1e-6);
    if (ext0 > 0 && free(0)) brick(-ext0, 0, ys, yh);
    if (ext1 > 0 && free(W.l)) brick(W.l, W.l + ext1, ys, yh);
  }
}

/** The bay of the punched faces. */
const PUNCH = 4.2;

/** One row of bays between s = a and b, from sill ys to head yh. */
function row(bx, W, a, b, ys, yh, brick, punched, mat) {
  if (punched) {
    // one window 1.6 m wide in the middle of each bay of about 4.2 m, set deep (panorama 26, panorama 77)
    const len = b - a, n = Math.round(len / PUNCH), holes = [];
    if (n < 1) { brick(a, b, ys, yh); return; }
    for (let j = 0; j < n; j++) { const c = a + ((j + 0.5) * len) / n; holes.push([c - 0.8, c + 0.8]); }
    for (const [p, q] of cut(a, b, holes)) brick(p, q, ys, yh);
    for (const [p, q] of holes) {
      face(bx, "claddingPale", W, p, q, -0.42, ys, yh);
      face(bx, "glass", W, p + 0.08, q - 0.08, -0.39, ys + 0.08, yh - 0.08);
      face(bx, "claddingPale", W, p + 0.08, q - 0.08, -0.37, ys + 1.55, ys + 1.63);
    }
    return;
  }
  const len = b - a, n = Math.round(len / BAY);
  if (n < 1 || len / n < WIDE + 0.6) { brick(a, b, ys, yh); return; }
  const w = len / n, e = (w - WIDE - MID - SLIT) / 2, holes = [];
  for (let j = 0; j < n; j++) {
    const s = a + j * w;
    if (e < 0.15) {
      const c = s + (w - WIDE) / 2;
      holes.push([c, c + WIDE]);
      continue;
    }
    holes.push([s + e, s + e + WIDE], [s + e + WIDE + MID, s + e + WIDE + MID + SLIT]);
  }
  for (const [p, q] of cut(a, b, holes)) brick(p, q, ys, yh);
  for (const [p, q] of holes) {
    if (q - p > 1) {
      face(bx, "brick", W, p, q, -0.28, ys, ys + RED);
      window(bx, W, p, q - p, ys + RED, yh, true);
    } else window(bx, W, p, q - p, ys, yh, false);
  }
}

/** The ends to run each wall's bands past its corners: SKIN at a convex corner, nothing at a re-entrant one. */
export function ends(walls, k) {
  const n = walls.length, prev = walls[(k + n - 1) % n], next = walls[(k + 1) % n];
  return { ext0: convex(prev, walls[k]) ? SKIN : 0, ext1: convex(walls[k], next) ? SKIN : 0 };
}

