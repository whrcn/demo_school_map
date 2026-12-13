// The new building on the courtyard (50): the four storeys of glass at the foot of the tower's west face; before
// its south part a low block of two storeys whose north end is a curved wall of the red panels under a white band,
// its west face pale stone panels with a tall window (93 shows its pale metal roof by the tower's south-west
// corner); and north of the courtyard the white link block, five storeys, from the old north range to the tower
// (50: pale stone ends, a wall of glass between them over a ground storey of the red panels). The link's north face
// on Beijing West Road is not seen: drawn after its south face.
import { Boxes, FL, LFL, LINK, LOW, LOW_PARAPET, TOWER, FOOT, box, facesOf, fbox, openWall, xz } from "./common.js";
import { frameOf } from "../../kit/plan.js";

const RED = "terracotta", PALE = "claddingPale", CURTAIN = "glassGreen", FRAME = "paint", GLASS = "glass", CLEAR = "glassPale";

/** The atrium's glass in the west face's opening (tower.js), standing 0.5 m out of the wall: mullions every 2.2 m,
 * a bar at each floor, a white head. */
function atrium(x) {
  const f = facesOf(TOWER).west, u0 = 15.0, u1 = f.len - 0.6, top = FL[4];
  fbox(x, f, CLEAR, u0 - 0.05, u1 + 0.05, -0.55, 0.4, FOOT + 0.03, top + 0.05);
  const n = Math.round((u1 - u0) / 2.2);
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n;
    fbox(x, f, FRAME, u - 0.05, u + 0.05, 0.4, 0.5, 0, top);
  }
  for (let k = 1; k < 4; k++) fbox(x, f, FRAME, u0, u1, 0.4, 0.48, FL[k] - 0.05, FL[k] + 0.05);
  fbox(x, f, FRAME, u0 - 0.1, u1 + 0.1, -0.45, 0.6, top + 0.05, top + 0.35);
}

/** The low block before the atrium's south half (50: its curved end under the atrium's middle; 93: its pale roof
 * by the tower's south-west corner): plan a 29.5 to the tower, b -6.0 to the wing's north face; its north-west
 * corner a quarter round of radius 4.5 m in the red panels; height by scale on 50 against the atrium (its white
 * band's top at about 7.6 m). */
const LB = { a0: 29.5, a1: TOWER.a0, b0: -6.0, b1: 9.6, r: 4.5, top: 7.6 };

/** A wall along an arc in (a, b) about centre c from angle t0 to t1 (radians, a = cos, b = sin), radius r, d0 to d1
 * out of it, in short straight pieces. */
function arc(x, m, c, r, t0, t1, d0, d1, y0, y1, n = 10) {
  for (let i = 0; i < n; i++) {
    const s0 = t0 + ((t1 - t0) * i) / n, s1 = t0 + ((t1 - t0) * (i + 1)) / n;
    const p = xz(c[0] + r * Math.cos(s0), c[1] + r * Math.sin(s0)), q = xz(c[0] + r * Math.cos(s1), c[1] + r * Math.sin(s1));
    const fr = frameOf(p, q), l = fr.l;
    x.add(m, p, fr, -0.03, l + 0.03, d0, d1, y0, y1);
  }
}

function lowBlock(x) {
  const c = [LB.a0 + LB.r, LB.b0 + LB.r], top = LB.top;
  // the curved red wall from the north face round to the west face (anticlockwise on the map: outward is right)
  arc(x, RED, c, LB.r, -Math.PI / 2, -Math.PI, -0.4, 0, FOOT, top - 0.6);
  // the solid behind it
  box(x, RED, c[0] - 0.2, LB.a1, LB.b0 + 0.4, LB.b1, FOOT, top - 0.6);
  box(x, RED, LB.a0 + 0.45, c[0] + 0.01, c[1] - 0.2, LB.b1, FOOT, top - 0.6);
  box(x, RED, LB.a0 + 1.4, c[0], LB.b0 + 1.4, c[1], FOOT, top - 0.6);
  // the north face east of the curve: red
  const n = facesOf(LB).north;
  fbox(x, n, RED, LB.r, n.len, -0.4, 0, FOOT, top - 0.6);
  // the west face south of the curve: pale stone panels with a tall window
  const w = facesOf(LB).west, holes = [[LB.r + 1.2, LB.r + 2.6, 0.4, top - 1.2]];
  openWall(x, w, PALE, LB.r + 0.12, w.len, FOOT, top - 0.6, -0.45, 0, holes);
  fbox(x, w, GLASS, holes[0][0] - 0.05, holes[0][1] + 0.05, -0.32, -0.25, 0.35, top - 1.15);
  for (let y = 1.6; y < top - 1.3; y += 1.2) fbox(x, w, FRAME, holes[0][0], holes[0][1], -0.25, -0.18, y - 0.04, y + 0.04);
  fbox(x, w, FRAME, (holes[0][0] + holes[0][1]) / 2 - 0.04, (holes[0][0] + holes[0][1]) / 2 + 0.04, -0.25, -0.18, 0.4, top - 1.2);
  // the white band round the top, standing 0.5 m out, following the curve
  arc(x, FRAME, c, LB.r, -Math.PI / 2, -Math.PI, -0.45, 0.5, top - 0.6, top);
  fbox(x, n, FRAME, LB.r, n.len, -0.45, 0.5, top - 0.6, top);
  fbox(x, w, FRAME, LB.r, w.len, -0.45, 0.5, top - 0.6, top);
  // the pale metal roof
  box(x, "roofPale", c[0] - 0.3, LB.a1 - 0.05, LB.b0 + 0.3, LB.b1 - 0.05, top - 0.55, top - 0.15);
  box(x, "roofPale", LB.a0 + 0.3, c[0] - 0.28, c[1] - 0.3, LB.b1 - 0.05, top - 0.55, top - 0.15);
  box(x, "roofPale", LB.a0 + 1.5, c[0] - 0.28, LB.b0 + 1.5, c[1] - 0.28, top - 0.55, top - 0.15);
}

/** The link block: pale stone ends and a wall of glass in mullions between them over storeys 2 to 5, the ground
 * storey in the red panels (50), the parapet at the south range's height. */
function link(x) {
  const F = facesOf(LINK);
  for (const f of [F.south, F.north]) {
    const holes = [[3.0, f.len - 2.0, LFL[1] + 0.3, LOW - 0.3]];
    fbox(x, f, CURTAIN, holes[0][0] - 0.05, holes[0][1] + 0.05, -0.4, -0.3, holes[0][2] - 0.05, holes[0][3] + 0.05);
    for (let k = 2; k < 5; k++) fbox(x, f, FRAME, holes[0][0], holes[0][1], -0.3, -0.2, LFL[k] - 0.1, LFL[k] + 0.1);
    const n = Math.round((holes[0][1] - holes[0][0]) / 1.5);
    for (let i = 1; i < n; i++) {
      const u = holes[0][0] + ((holes[0][1] - holes[0][0]) * i) / n;
      fbox(x, f, FRAME, u - 0.04, u + 0.04, -0.3, -0.2, holes[0][2], holes[0][3]);
    }
    openWall(x, f, PALE, 0, f.len, LFL[1], LOW_PARAPET, -0.45, 0, holes);
    // the ground storey: red panels with glass doors and windows in it
    const g = [];
    for (let u = 2.0; u + 2.4 < f.len - 1.0; u += 4.0) g.push([u, u + 2.4, 0.0, LFL[1] - 1.0]);
    openWall(x, f, RED, 0, f.len, FOOT, LFL[1], -0.45, 0, g);
    for (const h of g) fbox(x, f, GLASS, h[0] - 0.05, h[1] + 0.05, -0.34, -0.26, h[2] - 0.05, h[3] + 0.05);
    fbox(x, f, PALE, -0.05, f.len + 0.05, -0.6, 0.05, LOW_PARAPET, LOW_PARAPET + 0.15);
  }
  box(x, PALE, LINK.a0, LINK.a1, LINK.b0 + 0.45, LINK.b1 - 0.45, FOOT, LOW - 0.25);
  box(x, "roofPale", LINK.a0, LINK.a1, LINK.b0 + 0.47, LINK.b1 - 0.47, LOW - 0.25, LOW);
}

export function court(b) {
  const x = new Boxes();
  atrium(x);
  lowBlock(x);
  link(x);
  x.flush(b);
}
