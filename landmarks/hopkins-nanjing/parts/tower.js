// The tower of the new building (2006): ten storeys in red terracotta panels. The top five storeys have long rows
// of windows between pale stone piers on the west face (50) and the east face (93); the east face has a column of
// single windows at its north end, one a storey (93); the south face, over the south range, has a full-height
// strip of glass at its west end and a column of single windows (93); the west face has a storey of louvres over
// four storeys of glass (50). The north face's red part, west of the glass corner, is not seen: drawn plain.
import {
  Boxes, FL, PARAPET, ROOF, LOW, TOWER, GLASSC, FOOT, box, facesOf, fbox, openWall, pane,
} from "./common.js";

const RED = "terracotta", STONE = "claddingPale", GLASS = "glass", CURTAIN = "glassGreen", FRAME = "paint", DARK = "iron";
/** Depths out of a face: the red wall's pieces from WALL to 0, the window glass at PANE, the solid behind. */
const WALL = -0.5, PANE = [-0.36, -0.28];
const F = facesOf(TOWER);

/** A long row of windows in storey k from u0 to u1, n windows between pale piers (50, 93): the opening, a pale sill
 * and head standing out of the wall, the piers, the glass. */
function band(x, f, k, u0, u1, n, holes) {
  const y0 = FL[k] + 1.15, y1 = FL[k] + 3.15, pier = 0.95;
  holes.push([u0, u1, y0, y1]);
  fbox(x, f, STONE, u0 - 0.15, u1 + 0.15, WALL + 0.05, 0.1, y0 - 0.16, y0 + 0.05);
  fbox(x, f, STONE, u0 - 0.15, u1 + 0.15, WALL + 0.05, 0.06, y1 - 0.05, y1 + 0.12);
  const w = (u1 - u0 - (n + 1) * pier) / n;
  for (let i = 0; i <= n; i++) {
    const p0 = u0 + i * (w + pier);
    fbox(x, f, STONE, Math.max(u0 - 0.1, p0 - 0.02), Math.min(u1 + 0.1, p0 + pier + 0.02), WALL + 0.05, -0.14, y0 + 0.05, y1 - 0.05);
    if (i < n) {
      pane(x, f, GLASS, [p0 + pier, p0 + pier + w, y0 + 0.05, y1 - 0.05], PANE[0], PANE[1]);
      // a light frame: a bar across a third of the way down and a post in the middle
      const m = p0 + pier + w / 2, t = y1 - 0.7;
      fbox(x, f, FRAME, p0 + pier, p0 + pier + w, -0.3, -0.22, t - 0.04, t + 0.04);
      fbox(x, f, FRAME, m - 0.04, m + 0.04, -0.3, -0.22, y0 + 0.05, y1 - 0.05);
    }
  }
}

/** A single window in storey k at u (93: a level oblong in a pale frame standing out a little). */
function single(x, f, k, u, w, holes, h0 = 1.55, h1 = 2.65) {
  const y0 = FL[k] + h0, y1 = FL[k] + h1, h = [u - w / 2, u + w / 2, y0, y1];
  holes.push(h);
  pane(x, f, GLASS, h, PANE[0], PANE[1]);
  fbox(x, f, STONE, h[0] - 0.12, h[1] + 0.12, -0.2, 0.08, y0 - 0.12, y0 + 0.02);
  fbox(x, f, STONE, h[0] - 0.12, h[1] + 0.12, -0.2, 0.08, y1 - 0.02, y1 + 0.12);
  fbox(x, f, STONE, h[0] - 0.12, h[0] + 0.02, -0.2, 0.08, y0 + 0.02, y1 - 0.02);
  fbox(x, f, STONE, h[1] - 0.02, h[1] + 0.12, -0.2, 0.08, y0 + 0.02, y1 - 0.02);
}

/** The west face (50): the five rows over storeys 6 to 10 nearly its whole length; storey 5 plain with a long
 * panel of louvres; under it four storeys of glass from b -18.5 to the south end (the glass is drawn by
 * court.js). The north part under the rows stands behind the link block and the old north range. */
function west(x) {
  const f = F.west, L = f.len, holes = [];
  for (let k = 5; k < 10; k++) band(x, f, k, 1.0, L - 2.6, 12, holes);
  // the louvres (50: x 355 to 870 of the face's 35 to 935): dark behind, slats in the red before it
  const l0 = 16.7, l1 = 43.5, y0 = FL[4] + 0.9, y1 = FL[4] + 3.4;
  holes.push([l0, l1, y0, y1]);
  fbox(x, f, DARK, l0 - 0.05, l1 + 0.05, -0.46, -0.38, y0 - 0.05, y1 + 0.05);
  for (let y = y0 + 0.12; y < y1 - 0.1; y += 0.25) fbox(x, f, RED, l0, l1, -0.36, -0.2, y, y + 0.09);
  // the atrium's opening: storeys 1 to 4
  holes.push([15.0, L - 0.6, FOOT, FL[4]]);
  openWall(x, f, RED, 0, L, FOOT, PARAPET, WALL, 0, holes);
}

/** The east face (93): five rows from b -15 to b 11 over storeys 6 to 10; the column of single windows at b -18.3
 * from the ground storey up; the rest plain red (the stone wall and the glass screen stand before its foot). */
function east(x) {
  const f = F.east, L = f.len, holes = [], u = (b) => b - TOWER.b0;
  const g = GLASSC.b1 - TOWER.b0; // the glass corner covers the face north of here
  for (let k = 5; k < 10; k++) band(x, f, k, u(-15.0), u(11.2), 8, holes);
  for (let k = 0; k < 10; k++) single(x, f, k, u(-18.3), 1.7, holes);
  openWall(x, f, RED, g + 0.2, L, FOOT, PARAPET, WALL, 0, holes);
}

/** The south face over the south range (93): the strip of glass in mullions at its west end, from the stone
 * block's roof to the top; a column of single windows on the red part's middle. */
function south(x) {
  const f = F.south, L = f.len, holes = [];
  const g0 = 0.4, g1 = 6.7, y0 = LOW - 0.3;
  holes.push([g0, g1, LOW + 1.2, ROOF + 0.3]);
  fbox(x, f, CURTAIN, g0 - 0.05, g1 + 0.05, -0.42, -0.3, LOW + 1.15, ROOF + 0.35);
  for (let k = 5; k <= 10; k++) fbox(x, f, FRAME, g0, g1, -0.3, -0.18, FL[k] - 0.1, FL[k] + 0.1);
  for (let u = g0; u <= g1 + 1e-6; u += (g1 - g0) / 4) fbox(x, f, FRAME, u - 0.06, u + 0.06, -0.3, -0.16, LOW + 1.25, ROOF + 0.25);
  for (let k = 5; k < 10; k++) single(x, f, k, 11.0, 2.3, holes);
  openWall(x, f, RED, 0, L, y0, PARAPET, WALL, 0, holes);
}

/** The north face's red part west of the glass corner: plain. */
function north(x) {
  const f = F.north;
  fbox(x, f, RED, 0, GLASSC.a0 - TOWER.a0, WALL, 0, FOOT, PARAPET);
}

export function tower(b) {
  const x = new Boxes();
  west(x);
  east(x);
  south(x);
  north(x);
  // the pale coping on the parapet
  const T = TOWER, i = -WALL;
  for (const f of [F.west, F.south]) fbox(x, f, STONE, -0.05, f.len + 0.05, -0.62, 0.06, PARAPET, PARAPET + 0.2);
  fbox(x, F.east, STONE, GLASSC.b1 - T.b0, F.east.len + 0.05, -0.62, 0.06, PARAPET, PARAPET + 0.2);
  // the solid behind the walls, the roof and the parapet's inner face
  box(x, RED, T.a0 + i, T.a1 - i, GLASSC.b1, T.b1 - i, FOOT, ROOF - 0.3);
  box(x, RED, T.a0 + i, GLASSC.a0, T.b0 + i, GLASSC.b1 + 0.01, FOOT, ROOF - 0.3);
  box(x, "roofPale", T.a0 + i, T.a1 - i, GLASSC.b1 + 0.02, T.b1 - i, ROOF - 0.3, ROOF + 0.05);
  box(x, "roofPale", T.a0 + i, GLASSC.a0 - 0.02, T.b0 + i, GLASSC.b1 + 0.03, ROOF - 0.3, ROOF + 0.05);
  x.flush(b);
}
