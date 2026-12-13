// The main entrance, in the recess of the east face (pano 57 stands before it): five steps up to the floor, a
// brick pier in the middle with a pair of glass doors either side under the fins, and a glass canopy hung on two
// rods from the ceiling. The sign on the pier and the name at the parapet are not drawn.
import { Boxes } from "../../kit/plan.js";
import { BAND, CEILING, EAST, ENTRANCE, FOOT, GROUND_FLOOR, RECESS, WALLS } from "./common.js";

/** The steps: five risers of 0.15 m; the top edge stands this far inside the outline. */
const RISER = 0.15, TREAD = 0.3, EDGE = -0.9;
/** The doors' head above the floor (pano 57: 5.7° at 20 m), and the canopy: half its width, its back and front
 * edges from the outline, its height (pano 57: the back edge 8.1° at 20.1 m, the front 10.6° at 17.5 m; it rises
 * a little to the front, and is drawn level). */
const DOOR_HEAD = 2.87, CANOPY = { half: 3.0, back: -RECESS + 0.38, front: -0.4, y: 4.7 };

export function entrance(b) {
  const boxes = new Boxes(), wall = WALLS[EAST], { p, t, n } = wall, c = ENTRANCE.s;
  const at = (s, d, y) => [p[0] + s * t[0] + d * n[0], y, p[1] + s * t[1] + d * n[1]];
  // the steps, and the low blocks at their ends
  for (let k = 1; k <= 4; k++) boxes.add("grey", p, wall, c - ENTRANCE.steps, c + ENTRANCE.steps, EDGE + (k - 1) * TREAD, EDGE + k * TREAD, FOOT + 0.03, GROUND_FLOOR - k * RISER);
  for (const side of [-1, 1]) {
    const s0 = c + side * ENTRANCE.steps, s1 = c + side * ENTRANCE.half;
    boxes.add("grey", p, wall, Math.min(s0, s1), Math.max(s0, s1), EDGE, EDGE + 4 * TREAD, FOOT + 0.03, GROUND_FLOOR);
  }
  // the pier in the middle, from the floor to the ceiling
  boxes.add("brickTaupe", p, wall, c - 0.42, c + 0.42, -RECESS - 0.1, -RECESS + 0.5, GROUND_FLOOR - 0.05, CEILING + 0.03);
  // the doors' frames: a pair of doors and a side light either side of the pier, a light over them
  const frame = (s0, s1, y0, y1) => boxes.add("screenGrey", p, wall, s0, s1, -RECESS - 0.08, -RECESS + 0.1, y0, y1);
  const head = GROUND_FLOOR + DOOR_HEAD;
  for (const side of [-1, 1]) {
    for (const s of [1.35, 2.25, ENTRANCE.doors - 0.03]) frame(c + side * s - 0.03, c + side * s + 0.03, GROUND_FLOOR - 0.03, s === 1.35 ? head : BAND[0] + 0.05);
    const s0 = c + side * 0.4, s1 = c + side * ENTRANCE.doors;
    frame(Math.min(s0, s1), Math.max(s0, s1), head - 0.03, head + 0.04);
    frame(Math.min(s0, s1), Math.max(s0, s1), GROUND_FLOOR - 0.04, GROUND_FLOOR + 0.03);
  }
  // the canopy: glass on a frame of pale steel
  const { half, back, front, y } = CANOPY;
  boxes.add("glassPale", p, wall, c - half + 0.03, c + half - 0.03, back + 0.03, front - 0.03, y, y + 0.03);
  const beam = (s0, s1, d0, d1) => boxes.add("screenSilver", p, wall, s0, s1, d0, d1, y - 0.14, y - 0.01);
  beam(c - half, c + half, back, back + 0.08);
  beam(c - half, c + half, front - 0.08, front);
  for (let k = 0; k <= 4; k++) {
    const s = c - half + 0.04 + (k * (2 * half - 0.08)) / 4;
    beam(s - 0.04, s + 0.04, back + 0.02, front - 0.02);
  }
  // the two rods it hangs on, from the ceiling down to its front half
  for (const side of [-1, 1]) rod(boxes, "screenGrey", at(c + side * 0.95, -RECESS + 0.35, CEILING + 0.03), at(c + side * 1.2, -1.3, y - 0.05), 0.025);
  boxes.flush(b);
}

/** A thin square bar from a to b, h half its thickness. */
function rod(boxes, material, a, b, h) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...u);
  for (let k = 0; k < 3; k++) u[k] /= l;
  // v: level and square to the bar; w = u × v
  const m = Math.hypot(u[0], u[2]), v = [(-u[2] / m) * h, 0, (u[0] / m) * h];
  const w = [(u[1] * v[2] - u[2] * v[1]), (u[2] * v[0] - u[0] * v[2]), (u[0] * v[1] - u[1] * v[0])];
  const pt = (o, i, j) => [o[0] + i * v[0] + j * w[0], o[1] + i * v[1] + j * w[1], o[2] + i * v[2] + j * w[2]];
  boxes.quad(material, pt(a, 1, -1), pt(a, 1, 1), pt(b, 1, 1), pt(b, 1, -1));
  boxes.quad(material, pt(a, -1, 1), pt(a, -1, -1), pt(b, -1, -1), pt(b, -1, 1));
  boxes.quad(material, pt(a, 1, 1), pt(a, -1, 1), pt(b, -1, 1), pt(b, 1, 1));
  boxes.quad(material, pt(a, -1, -1), pt(a, 1, -1), pt(b, 1, -1), pt(b, -1, -1));
}
