// The pale blocks that make the tower's faces up to the 24th storey (228: the north face): the broad middle block on
// each face, its windows in three columns (a small window each side of a wide one), a grey band under each row, the
// top three rows one tall glazed opening a column under a band of blue-green glass sloping out, small square windows
// high in its plain ends; and the plain block at each corner. The glass strips between them are the shaft's
// (shaft.js). Seen: the north face from about the 7th storey up (228), the west face's middle block (106, 193).
// The east and south faces and every face's lower storeys follow the same rule: no reference shows them, nor any
// entrance, and none is drawn.
import {
  BAND, BLOCK_TOP, Boxes, CORNER, D, FACES, FL, FOOT, HEAD, R, SILL, TALL, WINDOWS, A, B, box, fbox, solid,
} from "./common.js";

const WALL = "claddingPale", GREY = "renderGrey", GLASS = "glass", BAR = "paint", SLOPE = "glassGreen";
const ROWS = TALL.k0; // storeys 1 to 20 have a row of windows each; 21 to 23 the tall openings; 24 the top

/** A window's glass from u0 to u1, y0 to y1, set in a wall whose face is at dc; white bars between lights about
 * 0.8 m wide (106: the wide windows in eight lights, the small in two), and bars across at `across`. */
function windowAt(x, f, dc, u0, u1, y0, y1, across = []) {
  fbox(x, f, GLASS, u0 - 0.04, u1 + 0.04, dc + D.glass[0], dc + D.glass[1], y0 - 0.04, y1 + 0.04);
  const n = Math.max(1, Math.round((u1 - u0) / 0.8));
  for (let i = 1; i < n; i++) {
    const u = u0 + ((u1 - u0) * i) / n;
    fbox(x, f, BAR, u - 0.035, u + 0.035, dc + D.bar[0], dc + D.bar[1], y0 - 0.02, y1 + 0.02);
  }
  for (const y of across) fbox(x, f, BAR, u0 - 0.02, u1 + 0.02, dc + D.bar[0] - 0.01, dc + D.bar[1] + 0.01, y - 0.12, y + 0.12);
}

/** The grey band under a row of windows whose sill is at s, across u0 to u1 of a wall whose face is at dc. */
function band(x, f, dc, u0, u1, s) {
  fbox(x, f, GREY, u0, u1, dc + D.band[0], dc + D.band[1], s - BAND - 0.08, s - 0.08);
}

/** The middle block of a face. */
function middle(x, f) {
  const L = f.len, dc = f.front, m0 = L / 2 - f.mid / 2, m1 = L / 2 + f.mid / 2;
  const win = (f.len > 35 ? WINDOWS.ns : WINDOWS.ew).map(([p, q]) => [L / 2 + p, L / 2 + q]);
  const w0 = win[0][0], w1 = win[win.length - 1][1], back = -R - 0.3, wd = dc + D.wall;
  // the solid behind the walls, and the roof between its parapets
  fbox(x, f, WALL, m0 + 0.4, m1 - 0.4, back, wd, FOOT, BLOCK_TOP - 0.25);
  // the plain ends, each with a small square window high in the 24th storey
  const hi = [FL[23] + 0.5, FL[23] + 1.5];
  for (const [p, q] of [[m0, w0], [w1, m1]]) {
    const c = (p + q) / 2;
    fbox(x, f, WALL, p, q, back, dc, FOOT, hi[0]);
    fbox(x, f, WALL, p, q, back, dc, hi[1], BLOCK_TOP);
    fbox(x, f, WALL, p, c - 0.5, back, dc, hi[0] - 0.1, hi[1] + 0.1);
    fbox(x, f, WALL, c + 0.5, q, back, dc, hi[0] - 0.1, hi[1] + 0.1);
    windowAt(x, f, dc, c - 0.5, c + 0.5, hi[0], hi[1]);
  }
  // the walls between the window columns, up to the sloping glass
  for (let i = 0; i + 1 < win.length; i++) fbox(x, f, WALL, win[i][1], win[i + 1][0], back + 0.3, dc, FOOT, TALL.top);
  // the walls under each row of windows (from the floor's head of the storey below to the sill)
  for (let k = 0; k <= ROWS; k++) {
    const y0 = k === 0 ? FOOT : FL[k] - HEAD;
    fbox(x, f, WALL, w0, w1, wd, dc, y0, FL[k] + SILL);
    band(x, f, dc, m0 - 0.03, m1 + 0.03, FL[k] + SILL);
  }
  // the rows of windows, storeys 1 to 20
  for (let k = 0; k < ROWS; k++) for (const [p, q] of win) windowAt(x, f, dc, p, q, FL[k] + SILL, FL[k + 1] - HEAD);
  // storeys 21 to 23: one tall opening a column, a white bar across at each floor
  for (const [p, q] of win) windowAt(x, f, dc, p, q, FL[TALL.k0] + SILL, TALL.top, [FL[TALL.k0 + 1], FL[TALL.k0 + 2]]);
  // over them the band of blue-green glass, sloping out at its foot, before a wall set back
  const [s0, s1] = TALL.slope;
  fbox(x, f, WALL, w0, w1, wd, dc - 0.3, TALL.top - 0.1, s1 + 0.1);
  const at = (u, y, d) => { const [a, b] = f.ab(u, d); return [a, y, b]; };
  solid(x, SLOPE, [
    at(w0, s0, dc - 0.3), at(w1, s0, dc - 0.3), at(w1, s0, dc + 0.55), at(w0, s0, dc + 0.55),
    at(w0, s1, dc - 0.3), at(w1, s1, dc - 0.3), at(w1, s1, dc - 0.18), at(w0, s1, dc - 0.18),
  ]);
  // and the wall over it to the parapet's top
  fbox(x, f, WALL, w0, w1, wd, dc, s1, BLOCK_TOP);
}

/** The plain block at each corner, its two faces banded as the middle blocks are. */
function corners(x) {
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) {
    const a0 = sa < 0 ? -A : A - CORNER, b0 = sb < 0 ? -B : B - CORNER;
    box(x, WALL, a0, a0 + CORNER, b0, b0 + CORNER, FOOT, BLOCK_TOP);
  }
  for (const f of Object.values(FACES)) {
    for (let k = 0; k <= ROWS; k++) {
      band(x, f, 0, -0.03, CORNER + 0.03, FL[k] + SILL);
      band(x, f, 0, f.len - CORNER - 0.03, f.len + 0.03, FL[k] + SILL);
    }
  }
}

export function blocks(b) {
  const x = new Boxes();
  for (const f of Object.values(FACES)) middle(x, f);
  corners(x);
  x.flush(b);
}
