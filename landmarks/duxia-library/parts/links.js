// The three links between the blocks: the glass wall at the back of the funnel on the west, over an open
// passage; the glass box in its white frame at the top of the grand steps; and the link on the north, which no
// photograph shows and is drawn as the west one, down to the ground.
import { ENT_TOP, FOOT, LINK_TOP, LINKS, PLAT, PT } from "./common.js";
import { Boxes, frameOf, inset, prism } from "./shapes.js";

/** A link's plan, its two ends pushed `g` into the blocks they meet, so that no end lies in a block's face. */
function planOf(name, g = 0.2) {
  const [a, b, c, d] = LINKS[name].map((n) => PT[n]);
  const ab = frameOf(a, b).t, cd = frameOf(c, d).t;
  return [[a[0] - ab[0] * g, a[1] - ab[1] * g], [b[0] + ab[0] * g, b[1] + ab[1] * g], [c[0] - cd[0] * g, c[1] - cd[1] * g], [d[0] + cd[0] * g, d[1] + cd[1] * g]];
}

/** The glazing bars of a link's two glass faces, between y0 and y1: uprights about 1.5 m apart, rails 1.6 m. */
function bars(boxes, name, y0, y1) {
  const [a, b, c, d] = LINKS[name].map((n) => PT[n]);
  for (const [p, q] of [[a, b], [c, d]]) {
    const f = frameOf(p, q), n = Math.round(f.l / 1.5);
    for (let k = 0; k <= n; k++) boxes.add("screenBlack", p, f, (k * f.l) / n - 0.035, (k * f.l) / n + 0.035, -0.05, 0.06, y0, y1);
    for (let y = y0 + 1.6; y < y1 - 0.4; y += 1.6) boxes.add("screenBlack", p, f, 0, f.l, -0.05, 0.05, y - 0.035, y + 0.035);
  }
}

export function links(b) {
  const boxes = new Boxes();
  // west: glass from the passage's ceiling to one storey below the parapets
  const west = planOf("west");
  prism(b, west, PLAT - 0.1, LINK_TOP - 0.05, "glassPale");
  prism(b, inset(west, -0.05), PLAT - 0.35, PLAT, "grey");
  prism(b, inset(west, -0.05), LINK_TOP - 0.3, LINK_TOP, "grey");
  bars(boxes, "west", PLAT, LINK_TOP - 0.3);
  // north: the same, down to the ground
  const north = planOf("north");
  prism(b, north, FOOT, LINK_TOP - 0.05, "glassPale");
  prism(b, inset(north, -0.05), LINK_TOP - 0.3, LINK_TOP, "grey");
  bars(boxes, "north", 0, LINK_TOP - 0.3);
  // the entrance box: glass from the platform, a white frame round its south face and a white roof
  const box = planOf("entrance");
  prism(b, box, PLAT - 0.1, ENT_TOP - 0.05, "glassPale");
  prism(b, inset(box, -0.08), ENT_TOP - 0.5, ENT_TOP, "claddingPale");
  bars(boxes, "entrance", PLAT, ENT_TOP - 0.9);
  const [p, q] = LINKS.entrance.map((n) => PT[n]), f = frameOf(p, q);
  boxes.add("claddingPale", p, f, -0.1, 0.7, -0.1, 0.6, PLAT, ENT_TOP);
  boxes.add("claddingPale", p, f, f.l - 0.7, f.l + 0.1, -0.1, 0.6, PLAT, ENT_TOP);
  boxes.add("claddingPale", p, f, -0.1, f.l + 0.1, -0.1, 0.6, ENT_TOP - 0.9, ENT_TOP + 0.02);
  boxes.flush(b);
}
