// The walls, drawn along the outline's own lines by one rule (panorama 84, close, on C's north-west face; panorama
// 60 on A's front): grey brick to the top storey's sills, then red brick between the top storey's windows up to the
// eaves; windows in bays 3.2 m apart, each in a pale grey surround standing a little proud of the brick, a louvred
// panel under the glass and a dark head over it. The end faces have narrow windows in one or two columns (panorama
// 84, A's north tip). Faces no photograph shows are drawn by the same rule.
import { Boxes } from "../../kit/plan.js";
import {
  BACK, FOOT, GLASS0, GLASS1, GROUND, HEAD, NARROW, PORTAL, RECESS, RED_SILL, SILL, WALL, WING_A, WING_B, WING_C,
  bays, pierced,
} from "./common.js";

/** A window of a grey storey whose floor is at f, from a to b along w. */
function greyWindow(x, w, a, b, f) {
  const p = w.p, y0 = f + SILL, y1 = f + HEAD;
  // the surround, 3 cm into the opening so that its faces stand clear of the brick's
  x.add("grey", p, w, a - 0.12, a + 0.03, -0.05, 0.07, y0 - 0.12, y1 + 0.12);
  x.add("grey", p, w, b - 0.03, b + 0.12, -0.05, 0.07, y0 - 0.12, y1 + 0.12);
  x.add("grey", p, w, a + 0.03, b - 0.03, -0.05, 0.07, y1 - 0.03, y1 + 0.12);
  x.add("grey", p, w, a + 0.03, b - 0.03, -0.05, 0.07, y0 - 0.12, y0 + 0.03);
  // the louvred panel, the glass, its frame's mullion and transom, and the dark head
  x.add("screenGrey", p, w, a + 0.01, b - 0.01, -0.32, -0.26, f + SILL, f + GLASS0);
  x.add("glass", p, w, a + 0.01, b - 0.01, -0.32, -0.28, f + GLASS0, f + GLASS1);
  const m = (a + b) / 2;
  if (b - a > 1.5) x.add("iron", p, w, m - 0.04, m + 0.04, -0.28, -0.22, f + GLASS0, f + GLASS1);
  x.add("iron", p, w, a + 0.02, b - 0.02, -0.28, -0.22, f + GLASS0 - 0.06, f + GLASS0 + 0.02);
  x.add("iron", p, w, a + 0.02, b - 0.02, -0.28, -0.22, f + 2.45, f + 2.52);
  x.add("void", p, w, a + 0.01, b - 0.01, -0.45, -0.4, f + GLASS1, f + HEAD);
}

/** A window of the red storey, from a to b, from y0 to y1: glass set back, dark frames in three panes. */
function redWindow(x, w, a, b, y0, y1) {
  const p = w.p;
  x.add("glass", p, w, a + 0.01, b - 0.01, -0.32, -0.28, y0, y1);
  const n = b - a > 1.5 ? 3 : 2;
  for (let i = 1; i < n; i++) {
    const s = a + ((b - a) * i) / n;
    x.add("iron", p, w, s - 0.04, s + 0.04, -0.28, -0.22, y0, y1);
  }
  x.add("iron", p, w, a + 0.02, b - 0.02, -0.28, -0.22, y0, y0 + 0.08);
  x.add("iron", p, w, a + 0.02, b - 0.02, -0.28, -0.22, y1 - 0.08, y1);
  x.add("iron", p, w, a + 0.02, b - 0.02, -0.28, -0.22, y1 - 0.75, y1 - 0.68);
}

/**
 * One face of a block along w from s0 to s1. `cols`: the windows' centres (by default the bays); `width`: theirs;
 * `from`: the lowest storey with windows; `skip(c, i)`: true where storey i has no window at centre c; `y0`: the
 * wall's foot; `holes`: more openings in the grey brick (entrances).
 */
function face(x, w, wing, { s0 = 0, s1 = w.l, cols = null, width = wing.win, from = 0, skip = () => false, y0 = FOOT, holes = [] } = {}) {
  const cs = cols ?? bays(s0, s1, wing);
  const greyFloors = wing.red ? wing.floors.slice(0, -1) : wing.floors;
  const greyTop = wing.red ? wing.floors.at(-1) + RED_SILL : wing.soffit + 0.05;
  const open = [];
  greyFloors.forEach((f, i) => {
    if (i < from) return;
    for (const c of cs) if (!skip(c, i)) open.push([c - width / 2, c + width / 2, f]);
  });
  pierced(x, "brickTaupe", w, s0, s1, BACK, 0, y0, greyTop, [...open.map(([a, b, f]) => [a, b, f + SILL, f + HEAD]), ...holes]);
  for (const [a, b, f] of open) greyWindow(x, w, a, b, f);
  if (!wing.red) return;
  // the red storey: a pale band at its sills, red brick from there to the soffit between the windows
  const r0 = greyTop, r1 = wing.soffit - 0.3;
  x.add("renderGrey", w.p, w, s0 - 0.1, s1 + 0.1, -0.03, 0.08, r0 - 0.14, r0 + 0.06);
  const reds = cs.map((c) => [c - width / 2, c + width / 2, r0 + 0.1, r1]);
  pierced(x, "frameRed", w, s0, s1, BACK + 0.1, -0.05, r0, wing.soffit + 0.05, reds);
  for (const [a, b, c, e] of reds) redWindow(x, w, a, b, c, e);
}

const thirds = (l) => [l / 3, (2 * l) / 3];

export function walls(b) {
  const x = new Boxes();
  const W = WALL;
  // A: the front, its first two storeys' windows left out behind the portal, and the portal's opening
  const pm = (PORTAL.s0 + PORTAL.s1) / 2, ph = (PORTAL.s1 - PORTAL.s0) / 2 + WING_A.win / 2;
  face(x, W.aW, WING_A, {
    skip: (c, i) => i < 2 && Math.abs(c - pm) < ph,
    holes: [[PORTAL.open[0] - 0.1, PORTAL.open[1] + 0.1, GROUND, PORTAL.openTop]],
  });
  face(x, W.aNW, WING_A, { cols: [0.3 * W.aNW.l, 0.65 * W.aNW.l], width: NARROW });
  face(x, W.aNE, WING_A, { cols: [0.5 * W.aNE.l], width: NARROW });
  face(x, W.aS, WING_A);
  face(x, W.aE, WING_A, { cols: thirds(W.aE.l), width: NARROW });
  // the court face of the south wing: its east 16.5 m behind the low link WAY-1389329106 (not this unit's)
  face(x, W.aN, WING_A, { s1: 16.5, from: 2 });
  face(x, W.aN, WING_A, { s0: 16.5 });
  face(x, W.aCE, WING_A);
  face(x, W.aCN, WING_A, { cols: [] });
  // C: the north-west face, its ground storey open at the west corner (entrance.js); the south-west face the same
  const nwOpen = [W.cNW.l - RECESS.nw, W.cNW.l - RECESS.pier];
  face(x, W.cNW, WING_C, {
    skip: (c, i) => i === 0 && c + WING_C.win / 2 > nwOpen[0] - 0.3,
    holes: [[nwOpen[0], nwOpen[1], GROUND, RECESS.top]],
  });
  face(x, W.cSW, WING_C, {
    cols: thirds(W.cSW.l), width: NARROW,
    skip: (c, i) => i === 0 && c - NARROW / 2 < RECESS.sw + 0.3,
    holes: [[RECESS.pier, RECESS.sw, GROUND, RECESS.top]],
  });
  face(x, W.cNE, WING_C);
  face(x, W.cE, WING_C, { cols: thirds(W.cE.l), width: NARROW });
  face(x, W.cS, WING_C, { from: 2 });
  face(x, W.cCo, WING_C, { cols: [] });
  // over B: only the top storey shows
  face(x, W.cIn1, WING_C, { from: 2, y0: WING_B.top - 0.3 });
  face(x, W.cIn2, WING_C, { from: 2, y0: WING_B.top - 0.3 });
  // B: its open faces
  for (const k of ["b0", "b1", "b2", "b6"]) face(x, W[k], WING_B);
  x.flush(b);
}
