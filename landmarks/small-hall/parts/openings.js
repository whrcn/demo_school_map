// The openings and what fills them. The east door (52): a round-headed opening in a pale stone surround that
// stands out of the brick; near-black leaves set back in it, solid below and a square lattice over dark glass
// above. The round windows either side of it (52): a pale stone ring, a red-brown lattice over dark glass. The
// south door is drawn as the east one (museum: both arched). The south and north fronts' round-headed windows are
// not seen: drawn by the doors' rule.
import * as THREE from "three";
import { Boxes } from "../../kit/plan.js";
import { FLOOR, DOOR, OCULUS, SIDE_WIN } from "./common.js";
import { HD, HW, WALLS, PALE, STEP, panel, archPts, archBand, circlePts } from "./shapes.js";

/** A round window at x on the wall w: the ring, the glass, the lattice. */
function oculus(b, bx, w, x) {
  const { y, r, ring } = OCULUS, g = r - ring;
  const shape = new THREE.Shape(circlePts(x, y, r, 32));
  shape.holes.push(new THREE.Path(circlePts(x, y, g, 32)));
  panel(b, PALE, w, shape, -0.2, DOOR.proud);
  panel(b, "glass", w, new THREE.Shape(circlePts(x, y, g + 0.04, 24)), -0.27, -0.25);
  for (const o of [-0.16, 0, 0.16]) {
    const h = Math.sqrt(g * g - o * o) + 0.01;
    bx.add("paintRed", w.p, w, x + o - 0.015, x + o + 0.015, -0.25, -0.22, y - h, y + h);
    bx.add("paintRed", w.p, w, x - h, x + h, -0.25, -0.22, y + o - 0.015, y + o + 0.015);
  }
}

/** A round-headed window at x on the wall w, by the doors' rule: a pale surround standing on a pale sill, dark
 * glass, a red frame with a mullion and a bar at the head's spring. */
function sideWindow(b, bx, w, x) {
  const { w: ww, y0, crown, band } = SIDE_WIN, spring = crown - ww / 2;
  panel(b, PALE, w, archBand(x, ww, y0, crown, band), -0.2, DOOR.proud);
  bx.add(PALE, w.p, w, x - ww / 2 - band - 0.06, x + ww / 2 + band + 0.06, -0.25, DOOR.proud + 0.04, y0 - 0.14, y0);
  panel(b, "glass", w, new THREE.Shape(archPts(x, ww + 0.06, y0 - 0.01, crown + 0.03)), -0.27, -0.25);
  panel(b, "paintRed", w, archBand(x, ww - 0.12, y0, crown - 0.06, 0.06), -0.25, -0.2);
  bx.add("paintRed", w.p, w, x - 0.025, x + 0.025, -0.25, -0.21, y0, crown - 0.06);
  bx.add("paintRed", w.p, w, x - ww / 2, x + ww / 2, -0.25, -0.21, spring - 0.025, spring + 0.025);
}

/** A door at x on the wall w: the surround standing on the landing, a stone threshold, the leaves (solid below,
 * glass with a square lattice above, the meeting stile and a frame round the head). */
function door(b, bx, w, x) {
  const { w: dw, crown, band, proud, back, solid } = DOOR;
  panel(b, PALE, w, archBand(x, dw, FLOOR, crown, band), -0.2, proud);
  bx.add(STEP, w.p, w, x - dw / 2 - 0.02, x + dw / 2 + 0.02, -back - 0.02, 0.01, FLOOR - 0.12, FLOOR);
  const r = dw / 2, spring = crown - r, y1 = FLOOR + solid;
  bx.add("iron", w.p, w, x - r - 0.04, x + r + 0.04, -back - 0.04, -back + 0.04, FLOOR, y1 + 0.04);
  panel(b, "glass", w, new THREE.Shape(archPts(x, dw + 0.06, y1, crown + 0.03)), -back - 0.02, -back);
  panel(b, "iron", w, archBand(x, dw - 0.12, y1, crown - 0.06, 0.06), -back, -back + 0.04);
  bx.add("iron", w.p, w, x - 0.035, x + 0.035, -back, -back + 0.045, y1, crown - 0.05);
  const gap = 0.17, ri = r - 0.06;
  for (let o = -ri + gap; o < ri - 0.03; o += gap) {
    const top = spring + Math.sqrt(Math.max(0, ri * ri - o * o));
    bx.add("iron", w.p, w, x + o - 0.017, x + o + 0.017, -back, -back + 0.035, y1, top);
  }
  for (let y = y1 + gap; y < crown - 0.1; y += gap) {
    const half = y <= spring ? ri : Math.sqrt(Math.max(0, ri * ri - (y - spring) ** 2));
    bx.add("iron", w.p, w, x - half, x + half, -back, -back + 0.035, y - 0.017, y + 0.017);
  }
}

export function openings(b) {
  const bx = new Boxes();
  door(b, bx, WALLS.east, HW);
  door(b, bx, WALLS.south, HD);
  for (const sg of [-1, 1]) oculus(b, bx, WALLS.east, HW + sg * OCULUS.c);
  for (const s of SIDE_WIN.south) sideWindow(b, bx, WALLS.south, HD + s);
  for (const s of SIDE_WIN.north) sideWindow(b, bx, WALLS.north, HD - s);
  bx.flush(b);
}
