// The red wing on the north-west face (panorama 40): a frame of red brick piers about a bay apart and a red band
// along the top; between the piers grey brick and two rows of tall windows, each with a grey panel across its
// head; under them a grey soffit over the ground storey, which stands back behind the piers, glazed, the piers
// going down to the ground as square columns. Its court face, which nothing shows, is drawn by the same rule.
import { Boxes } from "../../kit/plan.js";
import { BACK, BIG, FLOORS, FOOT, RED, RED_END, RED_MID, TOP, WALL, pierced } from "./common.js";

const F0 = FLOORS[0];

function redFace(x, w, s0, s1, big = null) {
  const n = Math.max(1, Math.round((s1 - s0) / RED.bay)), bay = (s1 - s0) / n, hp = RED.pier / 2;
  const piers = Array.from({ length: n + 1 }, (_, j) => s0 + j * bay);
  // the piers (columns under the soffit) and the band
  // (when `big` is given, only those piers come down to the ground, broader; the others stop on the soffit)
  // each pier's two sides: the broad ones broader, and the main block's north-east end a broad blank pier
  const half = piers.map((_, j) => (big && big.includes(j) && j > 0 && j < n ? RED.bigPier / 2 : hp));
  const lo = piers.map((p, j) => Math.max(s0, p - half[j]));
  const hi = piers.map((p, j) => (big && j === 0 ? s0 + RED.end : Math.min(s1, p + half[j])));
  piers.forEach((p, j) => {
    const down = !big || big.includes(j);
    x.add("brick", w.p, w, lo[j], hi[j], BACK + 0.02, RED.proud, down ? FOOT + 0.03 : RED.soffit[0] + 0.03, RED.band);
  });
  x.add("brick", w.p, w, s0, s1, BACK + 0.02, RED.proud, RED.band, TOP + 0.03);
  x.add("grey", w.p, w, s0 - 0.03, s1 + 0.03, BACK - 0.05, RED.proud + 0.05, TOP, TOP + 0.08);
  // the soffit over the ground storey, and the ground storey's glazing behind the columns
  const r = -RED.recess;
  x.add("grey", w.p, w, s0 + 0.02, s1 - 0.02, r - 0.02, 0.15, RED.soffit[0], RED.soffit[1]);
  x.add("grey", w.p, w, s0 + 0.02, s1 - 0.02, r - 0.1, r + 0.1, FOOT + 0.05, F0);
  x.add("glass", w.p, w, s0 + 0.02, s1 - 0.02, r - 0.02, r + 0.02, F0, RED.soffit[0]);
  const m = Math.round((s1 - s0) / 1.4);
  for (let i = 1; i < m; i++) {
    const s = s0 + (i * (s1 - s0)) / m;
    x.add("iron", w.p, w, s - 0.04, s + 0.04, r + 0.03, r + 0.09, F0, RED.soffit[0]);
  }
  x.add("iron", w.p, w, s0 + 0.05, s1 - 0.05, r + 0.03, r + 0.09, F0 + 2.6, F0 + 2.68);
  // the grey brick between the piers, with the windows
  const holes = [];
  for (let j = 0; j < n; j++) {
    const a = hi[j] + 0.15, b = lo[j + 1] - 0.15;
    for (const [y0, y1] of RED.rows) holes.push([a, b, y0, y1]);
  }
  pierced(x, "brickTaupe", w, s0 + 0.03, s1 - 0.03, BACK, 0, RED.soffit[1], RED.band - 0.02, holes);
  for (const [a, b, y0, y1] of holes) {
    x.add("glassPale", w.p, w, a, b, -0.3, -0.26, y0, y1);
    // three lights and a transom; the grey panel across the head; a grey sill
    for (const t of [1 / 3, 2 / 3]) {
      const s = a + t * (b - a);
      x.add("iron", w.p, w, s - 0.04, s + 0.04, -0.255, -0.2, y0, y1 - 0.9);
    }
    x.add("iron", w.p, w, a + 0.01, b - 0.01, -0.255, -0.2, y0 + 1.1, y0 + 1.18);
    x.add("grey", w.p, w, a, b, -0.24, -0.1, y1 - 0.9, y1);
    x.add("grey", w.p, w, a - 0.05, b + 0.05, -0.28, 0.07, y0 - 0.1, y0 + 0.02);
  }
}

export function red(b) {
  const x = new Boxes();
  redFace(x, WALL.nw, 0, RED_MID);
  redFace(x, WALL.nw, RED_MID, RED_END, BIG);
  redFace(x, WALL.cNW, 0, WALL.cNW.l);
  x.flush(b);
}
