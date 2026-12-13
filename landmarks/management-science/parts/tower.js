// The tower's walls from the base's top to the roof, one rule a kind of strip along each face (common.js, LONG and
// END): white piers and plain walls; bays of two windows under deep white spandrels; the middle strip's wide
// glazed windows between dark louvres; columns of loggias with white rails; the end faces plain with a window column
// on the middle and a slit near each edge of the core. Behind it all one white solid, deep enough for the loggias.
// Seen: the south face (158, 160, 161) and the east face (163). The north and west faces follow the same rules.
import {
  Boxes, CORE, CORE_PARAPET, CORE_ROOF, D, END, FACES, FL, HEAD, JAMB, LONG, MULL, PARAPET, ROOF, SILL, TOWER, box, fbox,
} from "./common.js";

const WHITE = "paint", GLASS = "glass", METAL = "screenSilver", LOUVRE = "screenBlack";
const S0 = 3, S1 = 19; // the tower's storeys over the base: from FL[3] to the roof, FL[19]

/** A window opening's glass, from u0 to u1, behind the wall, through the storeys from FL[k0] to FL[k1]; in each
 * window a light frame: a bar across at its transom and a post up its middle (160: each window two lights under a
 * fanlight, in pale frames). */
function glassBehind(x, f, u0, u1, k0, k1) {
  fbox(x, f, GLASS, u0 - 0.05, u1 + 0.05, D.glass[0], D.glass[1], FL[k0], FL[k1]);
  for (let k = k0; k < k1; k++) {
    const y0 = FL[k] + SILL, y1 = FL[k + 1] - HEAD, t = y0 + 0.72 * (y1 - y0), m = (u0 + u1) / 2;
    fbox(x, f, METAL, u0 - 0.02, u1 + 0.02, D.frame[0], D.frame[1], t - 0.05, t + 0.05);
    if (u1 - u0 > 0.8) fbox(x, f, METAL, m - 0.04, m + 0.04, D.frame[0] + 0.01, D.frame[1] - 0.01, y0 - 0.02, t - 0.04);
  }
}

/** The white wall between window openings: spandrels across [u0, u1] between storeys k0 and k1 (and from the
 * base's top to the first sill), with openings of the windows left in it. */
function spandrels(x, f, u0, u1, k0, k1, top) {
  fbox(x, f, WHITE, u0, u1, D.back, D.wall, FL[k0] - 0.3, FL[k0] + SILL);
  for (let k = k0 + 1; k < k1; k++) fbox(x, f, WHITE, u0, u1, D.back, D.wall, FL[k] - HEAD, FL[k] + SILL);
  fbox(x, f, WHITE, u0, u1, D.back, D.wall, FL[k1] - HEAD, top);
}

/** A bay of two windows from u0 to u1, storeys k0 to k1; in the top storey one wide window across the bay (160:
 * the row of windows under the crown runs from pier to pier). */
function bay(x, f, u0, u1, k0, k1, top) {
  const w = (u1 - u0 - 2 * JAMB - MULL) / 2, m0 = u0 + JAMB + w, m1 = m0 + MULL;
  for (const [a, c] of [[u0, u0 + JAMB], [u1 - JAMB, u1]]) fbox(x, f, WHITE, a, c, D.back, D.wall, FL[k0] - 0.3, top);
  fbox(x, f, WHITE, m0, m1, D.back, D.wall, FL[k0] - 0.3, FL[k1 - 1] + SILL);
  spandrels(x, f, u0 + JAMB, u1 - JAMB, k0, k1, top);
  glassBehind(x, f, u0 + JAMB, m0, k0, k1 - 1);
  glassBehind(x, f, m1, u1 - JAMB, k0, k1 - 1);
  glassBehind(x, f, u0 + JAMB, u1 - JAMB, k1 - 1, k1);
}

/** The middle strip's wide window, storeys k0 to k1 (160: a band of glass across the strip in each storey, in
 * frames of four lights). */
function glazed(x, f, u0, u1, k0, k1, top) {
  spandrels(x, f, u0, u1, k0, k1, top);
  fbox(x, f, WHITE, u0, u1, D.back, D.glass[0] + 0.05, FL[k0] - 0.3, top);
  fbox(x, f, GLASS, u0 - 0.05, u1 + 0.05, D.glass[0], D.glass[1], FL[k0], FL[k1]);
  for (let i = 1; i < 4; i++) {
    const s = u0 + ((u1 - u0) * i) / 4;
    fbox(x, f, METAL, s - 0.05, s + 0.05, D.frame[0], D.frame[1], FL[k0] + 0.05, FL[k1] - 0.05);
  }
}

/** A column of dark louvres (160: dark slatted panels a storey high, either side of the middle strip, a white
 * band at each floor): a near-black panel behind, slats before it every 0.3 m. */
function louvre(x, f, u0, u1, k0, k1, top) {
  fbox(x, f, WHITE, u0, u1, D.back, -0.6, FL[k0] - 0.3, top);
  fbox(x, f, "iron", u0 - 0.03, u1 + 0.03, -0.62, -0.5, FL[k0] + 0.02, FL[k1] - 0.1);
  for (let k = k0; k < k1; k++) {
    for (let y = FL[k] + 0.35; y < FL[k + 1] - 0.45; y += 0.3) fbox(x, f, LOUVRE, u0 - 0.02, u1 + 0.02, -0.52, -0.3, y, y + 0.1);
  }
  for (let k = k0 + 1; k < k1; k++) fbox(x, f, WHITE, u0, u1, -0.36, -0.2, FL[k] - 0.12, FL[k] + 0.18);
  fbox(x, f, WHITE, u0, u1, -0.36, -0.2, FL[k1] - 0.12, top);
}

/** A column of loggias (158, 160, 161: open balconies in a column, a slab and a white rail at each floor, the
 * wall and windows set back). */
function loggia(x, f, u0, u1, k0, k1, top) {
  fbox(x, f, GLASS, u0 - 0.05, u1 + 0.05, D.loggia - 0.12, D.loggia, FL[k0], FL[k1]);
  for (let k = k0; k < k1; k++) {
    const y = FL[k];
    fbox(x, f, WHITE, u0, u1, D.back, D.wall, y - 0.3, y + 0.2);
    fbox(x, f, WHITE, u0 - 0.02, u1 + 0.02, D.back, D.loggia + 0.08, y + 0.2, y + 0.95);
    fbox(x, f, METAL, u0, u1, -0.42, -0.36, y + 0.2, y + 1.25);
    fbox(x, f, METAL, u0, u1, -0.48, -0.3, y + 1.2, y + 1.3);
  }
  fbox(x, f, WHITE, u0, u1, D.back, D.wall, FL[k1] - 0.3, top);
}

/** The long faces: one strip after another along LONG. */
function longFace(x, f) {
  for (const [kind, u0, u1] of LONG) {
    if (kind === "plain" || kind === "pier") fbox(x, f, WHITE, u0, u1, D.back, 0, FL[S0] - 0.3, PARAPET);
    else if (kind === "bay") bay(x, f, u0, u1, S0, S1, PARAPET);
    else if (kind === "glazed") glazed(x, f, u0, u1, S0, S1, PARAPET);
    else if (kind === "louvre") louvre(x, f, u0, u1, S0, S1, PARAPET);
    else if (kind === "loggia") loggia(x, f, u0, u1, S0, S1, PARAPET);
  }
}

/** An end face (163): plain, the middle window column, the slits. */
function endFace(x, f) {
  const L = f.len, m = L / 2, w = END.win / 2, s = END.slit / 2;
  const opens = [[m - w, m + w], ...END.slitAt.map((c) => [c - s, c + s])].sort((p, q) => p[0] - q[0]);
  const edges = [0, ...opens.flat(), L];
  for (let i = 0; i + 1 < edges.length; i += 2) fbox(x, f, WHITE, edges[i], edges[i + 1], D.back, 0, FL[S0] - 0.3, PARAPET);
  for (const [u0, u1] of opens) {
    spandrels(x, f, u0, u1, S0, S1, PARAPET);
    glassBehind(x, f, u0, u1, S0, S1);
  }
}

/** The core's faces over the roof, each (u along it, d out of it) to (a, b). */
const C = CORE;
const CORE_FACES = {
  south: { len: C.a1 - C.a0, ab: (u, d) => [C.a0 + u, C.b1 + d] },
  north: { len: C.a1 - C.a0, ab: (u, d) => [C.a0 + u, C.b0 - d] },
  east: { len: C.b1 - C.b0, ab: (u, d) => [C.a1 + d, C.b0 + u] },
  west: { len: C.b1 - C.b0, ab: (u, d) => [C.a0 - d, C.b0 + u] },
};

/** The core's three storeys over the roof (163, 161): its east face goes on with the middle window column; its south
 * and north faces have two windows a storey (161: windows in the core's south face over the name wall); its west
 * face is plain (no reference shows it). */
function core(x) {
  const y0 = ROOF - 0.45, y1 = CORE_PARAPET;
  for (const [name, f] of Object.entries(CORE_FACES)) {
    const L = f.len;
    let opens = [];
    if (name === "east") opens = [[L / 2 - END.win / 2, L / 2 + END.win / 2]];
    else if (name !== "west") opens = [[1.2, 2.6], [L - 3.4, L - 2.0]];
    const edges = [0, ...opens.flat(), L];
    for (let i = 0; i + 1 < edges.length; i += 2) fbox(x, f, WHITE, edges[i], edges[i + 1], -1.2, 0, y0, y1);
    for (const [u0, u1] of opens) {
      fbox(x, f, WHITE, u0, u1, -1.2, D.wall, y0, FL[S1] + SILL);
      for (let k = S1 + 1; k < 22; k++) fbox(x, f, WHITE, u0, u1, -1.2, D.wall, FL[k] - HEAD, FL[k] + SILL);
      fbox(x, f, WHITE, u0, u1, -1.2, D.wall, FL[22] - HEAD, y1);
      fbox(x, f, GLASS, u0 - 0.05, u1 + 0.05, D.glass[0], D.glass[1], FL[S1], FL[22]);
    }
  }
  box(x, WHITE, C.a0 + 1.1, C.a1 - 1.1, C.b0 + 1.1, C.b1 - 1.1, y0, CORE_ROOF + 0.2);
}

export function tower(b) {
  const x = new Boxes();
  longFace(x, FACES.south);
  longFace(x, FACES.north);
  endFace(x, FACES.west);
  endFace(x, FACES.east);
  core(x);
  // the solid behind the walls
  const i = -D.coreIn;
  box(x, WHITE, TOWER.a0 + i, TOWER.a1 - i, TOWER.b0 + i, TOWER.b1 - i, FL[S0] - 0.35, ROOF + 0.05);
  x.flush(b);
}
