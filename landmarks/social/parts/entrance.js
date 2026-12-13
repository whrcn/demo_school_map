// The entrances. A's front (panorama 60): a portal of pale grey stone blocks standing proud of the brick up to the
// second floor's sills, its opening two storeys tall and glazed in a grid behind a pale frame, three steps before it;
// the school's name in gold over the opening is not drawn. C's west corner (panorama 84): the ground storey open
// behind a corner pier, glass doors at the back, a grey band over the opening.
import { Boxes } from "../../kit/plan.js";
import { FOOT, GROUND, PORTAL, RECESS, WALL, pierced } from "./common.js";

/** The portal: a plain block of the pale grey stone (its joints, about 1.2 m by 0.5 m blocks in panorama 60, are
 * not drawn). */
function portal(x) {
  const w = WALL.aW, P = PORTAL, [o0, o1] = P.open;
  // the stone, with its opening; its back on the brick's face
  pierced(x, "renderGrey", w, P.s0, P.s1, 0, P.out, FOOT, P.top, [[o0, o1, GROUND, P.openTop]]);
  // a coping over its top, a little proud (panorama 60: a thin pale edge)
  x.add("claddingPale", w.p, w, P.s0 - 0.05, P.s1 + 0.05, -0.2, P.out + 0.05, P.top, P.top + 0.12);
  // the pale frame round the opening, standing 5 cm proud of the stone
  const fr = P.frame;
  x.add("claddingPale", w.p, w, o0 - fr, o0 + 0.05, 1.0, P.out + 0.05, GROUND, P.openTop + fr);
  x.add("claddingPale", w.p, w, o1 - 0.05, o1 + fr, 1.0, P.out + 0.05, GROUND, P.openTop + fr);
  x.add("claddingPale", w.p, w, o0 + 0.05, o1 - 0.05, 1.0, P.out + 0.05, P.openTop - 0.05, P.openTop + fr);
  // the opening's soffit is the stone's; the glazing at the back: doors below, a grid of panes over them
  const g = P.glass;
  x.add("glass", w.p, w, o0 - 0.05, o1 + 0.05, g - 0.05, g, GROUND, P.openTop);
  const n = 6;
  for (let i = 0; i <= n; i++) {
    const s = o0 + ((o1 - o0) * i) / n;
    x.add("iron", w.p, w, s - 0.05, s + 0.05, g, g + 0.08, GROUND, P.openTop);
  }
  for (const y of [GROUND + 2.6, GROUND + 3.0, 4.8, 6.4]) x.add("iron", w.p, w, o0, o1, g, g + 0.08, y - 0.05, y + 0.05);
  // the floor in the opening, from the glass to the portal's front
  x.add("claddingPale", w.p, w, o0 + 0.02, o1 - 0.02, g - 0.1, P.out - 0.02, FOOT + 0.1, GROUND - 0.02);
  // three steps down to the square
  const s0 = o0 - 0.9, s1 = o1 + 0.9;
  for (let k = 0; k < 3; k++) {
    const top = GROUND - 0.02 - 0.2 * k;
    x.add("claddingPale", w.p, w, s0 - 0.3 * k, s1 + 0.3 * k, P.out - 0.1, P.out + 0.6 + 0.4 * k, FOOT + 0.1, top);
  }
}

/** C's open corner: the floor, the glass doors at the back of the opening, the band over it. */
function corner(x) {
  const nw = WALL.cNW, sw = WALL.cSW, R = RECESS, d = R.d;
  const a = nw.l - R.nw;
  // the floor under the opening
  x.add("claddingPale", nw.p, nw, a + 0.02, nw.l - 0.02, -d - 0.1, -0.02, FOOT + 0.1, GROUND - 0.02);
  x.add("claddingPale", sw.p, sw, 0.02, R.sw - 0.02, -d - 0.1, -0.02, FOOT + 0.1, GROUND - 0.02);
  // the glass at the back, 4 cm before the core
  x.add("glass", nw.p, nw, a, nw.l - d + 0.04, -d + 0.04, -d + 0.08, GROUND, R.top - 0.03);
  x.add("glass", sw.p, sw, d - 0.04, R.sw, -d + 0.04, -d + 0.08, GROUND, R.top - 0.03);
  for (const [w, s0, s1] of [[nw, a, nw.l - d], [sw, d, R.sw]]) {
    const n = Math.max(2, Math.round((s1 - s0) / 1.6));
    for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n;
      x.add("iron", w.p, w, s - 0.05, s + 0.05, -d + 0.08, -d + 0.15, GROUND, R.top - 0.03);
    }
    x.add("iron", w.p, w, s0, s1, -d + 0.08, -d + 0.15, GROUND + 2.5, GROUND + 2.6);
  }
  // the band over the opening (panorama 84: a grey band at the first floor, a little proud)
  x.add("renderGrey", nw.p, nw, a - 0.2, nw.l + 0.15, -0.2, 0.15, R.top - 0.15, R.top + 0.55);
  x.add("renderGrey", sw.p, sw, -0.15, R.sw + 0.2, -0.2, 0.15, R.top - 0.12, R.top + 0.52);
}

export function entrance(b) {
  const x = new Boxes();
  portal(x);
  corner(x);
  x.flush(b);
}
