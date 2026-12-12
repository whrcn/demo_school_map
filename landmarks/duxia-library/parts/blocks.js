// The three blocks: the glass behind every wall and the roofs (core), the stone faces with their bands and slit
// windows and the pale wall with the building's name on the south-east corner (stone), and the fins of the
// curved walls on the south and round the court (fins).
import { hash } from "../../kit/gothic.js";
import { BAND, BAND_PROUD, BLOCKS, FIN, FOOT, GLASS_IN, SKIN, SLIT, STOREY, STOREYS, TOP } from "./common.js";
import { Boxes, frameOf, inset, planOf, prism, walls } from "./shapes.js";

const NAMES = Object.keys(BLOCKS);

/** The glass that every wall stands before, and the flat roofs behind the parapets. */
export function core(b) {
  for (const name of NAMES) {
    const plan = planOf(name);
    prism(b, inset(plan, GLASS_IN), FOOT, TOP - 0.6, "glass");
    prism(b, inset(plan, GLASS_IN + 0.03), TOP - 0.6, TOP - 0.3, "roofGrey");
  }
}

/** The stone faces: a skin with a pale band at the top of each storey and, in a "stone" wall, slit windows set
 * unevenly along it, each a strip of glass with a red-brown panel beside it. */
export function stone(b) {
  const boxes = new Boxes(), W = SLIT.glass + SLIT.panel;
  for (const name of NAMES) for (const wall of walls(name)) {
    if (wall.kind === "fins") continue;
    for (let k = 0; k < wall.line.length - 1; k++) {
      const p = wall.line[k], f = frameOf(p, wall.line[k + 1]);
      if (wall.kind === "pale") {
        boxes.add("claddingPale", p, f, 0, f.l, -SKIN, 0, FOOT, TOP);
        continue;
      }
      boxes.add("screenGrey", p, f, 0, f.l, -SKIN, 0, FOOT, 0);
      for (let s = 0; s < STOREYS; s++) {
        const y0 = s * STOREY, y1 = y0 + STOREY;
        const open = k === 0 && wall.recess?.storeys.includes(s) ? wall.recess : null;
        for (const [from, to] of open ? [[0, open.from], [open.to, f.l]] : [[0, f.l]]) {
          let at = from;
          if (wall.kind === "stone") {
            let x = from + 1.4 + 3 * hash(p[0], p[1], s, from);
            while (x + W < to - 1.4) {
              boxes.add("screenGrey", p, f, at, x, -SKIN, 0, y0, y1);
              boxes.add("screenGrey", p, f, x, x + W, -SKIN, 0, y0, y0 + SLIT.foot);
              boxes.add("screenGrey", p, f, x, x + W, -SKIN, 0, y0 + SLIT.head, y1);
              // the panel goes a little into the pier beside it, so that its end is not a face of its own
              boxes.add("frameRed", p, f, x + SLIT.glass, x + W + 0.05, -0.33, -0.22, y0 + SLIT.foot - 0.05, y0 + SLIT.head + 0.05);
              at = x + W;
              x = at + 1.6 + 3.2 * hash(p[0], p[1], s, x);
            }
          }
          boxes.add("screenGrey", p, f, at, to, -SKIN, 0, y0, y1);
        }
        boxes.add("grey", p, f, 0, f.l, -0.1, BAND_PROUD, y1 - BAND, y1);
      }
      // the dark line along the parapet's top
      boxes.add("screenBlack", p, f, 0, f.l, -SKIN - 0.05, 0.04, TOP, TOP + 0.08);
    }
  }
  boxes.flush(b);
}

/** The curved walls: upright fins from the ground to the top before a curtain wall of dark glass with a grey
 * band at each floor, and a rail along their tops. */
export function fins(b) {
  const boxes = new Boxes();
  for (const name of NAMES) for (const wall of walls(name)) {
    if (wall.kind !== "fins") continue;
    let s = 0;
    for (let k = 0; k < wall.line.length - 1; k++) {
      const p = wall.line[k], f = frameOf(p, wall.line[k + 1]);
      for (; s < f.l; s += FIN.step) boxes.add("screenSilver", p, f, s - FIN.width / 2, s + FIN.width / 2, -FIN.depth, 0, FOOT, TOP - 0.1);
      s -= f.l;
      // the curtain wall behind the fins: darker glass than the slit windows', with a grey band at each floor
      boxes.add("glassGreen", p, f, -0.02, f.l + 0.02, -SKIN, -FIN.depth - 0.03, FOOT, TOP - 0.4);
      for (let n = 1; n < STOREYS; n++) boxes.add("screenGrey", p, f, -0.02, f.l + 0.02, -SKIN, -0.3, n * STOREY - 0.7, n * STOREY + 0.25);
      boxes.add("screenSilver", p, f, -0.02, f.l + 0.02, -SKIN, 0.05, TOP - 0.35, TOP + 0.02);
    }
  }
  boxes.flush(b);
}
