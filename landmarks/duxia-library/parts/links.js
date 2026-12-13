// The three links between the blocks: the glass wall at the back of the funnel on the west, over an open
// passage; the glass box in its white frame at the top of the grand steps, with the doors in a low white portal;
// and the link on the north, whose outside no photograph shows and which is drawn as the west one, down to the
// ground. Their glass is the fin walls' (dark, calm), not a bright one: so it looks in every view of them.
import { ENTRANCE, ENT_TOP, LINK_TOP, LINKS, PLAT, PT, footOf } from "./common.js";
import { Boxes, curve, frameOf, inset, prism } from "./shapes.js";

const GLASS = "glassGreen";

/** A link's plan, its two ends pushed `g` into the blocks they meet, so that no end lies in a block's face. */
function planOf(name, g = 0.2) {
  const [a, b, c, d] = LINKS[name].map((n) => PT[n]);
  const ab = frameOf(a, b).t, cd = frameOf(c, d).t;
  return [[a[0] - ab[0] * g, a[1] - ab[1] * g], [b[0] + ab[0] * g, b[1] + ab[1] * g], [c[0] - cd[0] * g, c[1] - cd[1] * g], [d[0] + cd[0] * g, d[1] + cd[1] * g]];
}

/** The glazing bars of the glass face from p to q, between y0 and y1: uprights about dx apart, rails dy. */
function bars(boxes, p, q, y0, y1, dx, dy) {
  const f = frameOf(p, q), n = Math.round(f.l / dx);
  for (let k = 0; k <= n; k++) boxes.add("screenBlack", p, f, (k * f.l) / n - 0.035, (k * f.l) / n + 0.035, -0.05, 0.06, y0, y1);
  for (let y = y0 + dy; y < y1 - 0.4; y += dy) boxes.add("screenBlack", p, f, 0, f.l, -0.045, 0.05, y - 0.035, y + 0.035);
}

export function links(b) {
  const boxes = new Boxes(), pts = (name) => LINKS[name].map((n) => PT[n]);
  // west: glass in squares of about 1.4 m, from the passage's ceiling to one storey below the parapets
  const west = planOf("west"), [wa, wb, wc, wd] = pts("west");
  prism(b, west, PLAT - 0.1, LINK_TOP - 0.05, GLASS);
  prism(b, inset(west, -0.05), PLAT - 0.35, PLAT, "grey");
  prism(b, inset(west, -0.05), LINK_TOP - 0.3, LINK_TOP, "grey");
  bars(boxes, wa, wb, PLAT - 0.05, LINK_TOP - 0.3, 1.4, 1.4);
  bars(boxes, wc, wd, PLAT - 0.05, LINK_TOP - 0.3, 1.4, 1.4);
  // north: the same, down to the ground
  const north = planOf("north"), [na, nb, nc, nd] = pts("north");
  prism(b, north, footOf(GLASS), LINK_TOP - 0.05, GLASS);
  prism(b, inset(north, -0.05), LINK_TOP - 0.3, LINK_TOP, "grey");
  bars(boxes, na, nb, -0.03, LINK_TOP - 0.3, 1.4, 1.4);
  bars(boxes, nc, nd, -0.03, LINK_TOP - 0.3, 1.4, 1.4);

  // the entrance box: its front stands ENTRANCE.out before the line o10 to o11, from one wing's curved wall to
  // the other's, in a white frame; a white roof; glass in panes about 2.2 m wide and 1.8 m high
  const [A, B, C, D] = planOf("entrance"), [a, e, i4, i5] = pts("entrance"), f = frameOf(a, e), out = ENTRANCE.out;
  /** How far along the front the line through these points crosses it. */
  const cross = (line) => {
    const sd = line.map(([x, z]) => [(x - a[0]) * f.t[0] + (z - a[1]) * f.t[1], (x - a[0]) * f.n[0] + (z - a[1]) * f.n[1]]);
    for (let k = 0; k < sd.length - 1; k++) if ((sd[k][1] - out) * (sd[k + 1][1] - out) <= 0) return sd[k][0] + ((out - sd[k][1]) / (sd[k + 1][1] - sd[k][1])) * (sd[k + 1][0] - sd[k][0]);
    return sd[0][0];
  };
  const names = (...list) => curve(list.map((n) => PT[n])).flat();
  const s0 = cross(names("o6", "o7", "o8", "o9", "o10").reverse()), s1 = cross(names("o11", "o12", "o13"));
  const at = (s) => [a[0] + s * f.t[0] + out * f.n[0], a[1] + s * f.t[1] + out * f.n[1]];
  const plan = [A, at(s0 - 0.3), at(s1 + 0.3), B, C, D];
  prism(b, plan, PLAT - 0.1, ENT_TOP - 0.05, GLASS);
  prism(b, inset(plan, -0.08), ENT_TOP - 0.5, ENT_TOP, "claddingPale");
  const p = at(s0), w = s1 - s0, post = 0.9, base = PLAT - 0.15;
  boxes.add("claddingPale", p, f, 0, post, -0.2, 0.6, base, ENT_TOP);
  boxes.add("claddingPale", p, f, w - post, w, -0.2, 0.6, base, ENT_TOP);
  boxes.add("claddingPale", p, f, 0, w, -0.2, 0.6, ENT_TOP - 0.9, ENT_TOP + 0.02);
  bars(boxes, at(s0 + post), at(s1 - post), PLAT - 0.05, ENT_TOP - 0.9, 2.2, 1.8);
  bars(boxes, i4, i5, PLAT - 0.05, ENT_TOP - 0.5, 2.2, 1.8);
  // the doors: a low white portal at the middle of the front, the same glass in it, its leaves about a metre wide
  const door = ENTRANCE.door, x0 = (w - door.width) / 2, x1 = x0 + door.width, head = PLAT + door.height, jamb = 0.4;
  boxes.add("claddingPale", p, f, x0, x0 + jamb, 0.03, door.depth, base, head);
  boxes.add("claddingPale", p, f, x1 - jamb, x1, 0.03, door.depth, base, head);
  boxes.add("claddingPale", p, f, x0, x1, 0.03, door.depth, head - jamb, head + 0.01);
  boxes.add(GLASS, p, f, x0 + jamb - 0.02, x1 - jamb + 0.02, 0.08, 0.3, PLAT - 0.03, head - jamb + 0.02);
  const leaves = Math.round((door.width - 2 * jamb) / 1), lw = (door.width - 2 * jamb) / leaves;
  for (let k = 1; k < leaves; k++) boxes.add("screenBlack", p, f, x0 + jamb + k * lw - 0.03, x0 + jamb + k * lw + 0.03, 0.27, 0.34, PLAT - 0.05, head - jamb);
  boxes.add("screenBlack", p, f, x0 + jamb, x1 - jamb, 0.27, 0.33, PLAT + 2.2, PLAT + 2.26);
  boxes.flush(b);
}
