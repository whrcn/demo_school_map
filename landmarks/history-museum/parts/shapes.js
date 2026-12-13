// Small shapes the parts share (copied from ../west-building/parts/shapes.js): a flat face turned to face a given way, and a solid of eight corners.
// Points are [x, y, z].

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** A flat face of three or four points, turned so that its front faces `toward` (a direction). */
export function face(boxes, material, pts, toward) {
  const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]));
  const p = dot(n, toward) < 0 ? [...pts].reverse() : pts;
  if (p.length === 3) boxes.tri(material, p[0], p[1], p[2]);
  else boxes.quad(material, p[0], p[1], p[2], p[3]);
}

/** A face that looks up. */
export const up = (boxes, material, pts) => face(boxes, material, pts, [0, 1, 0]);

/** A solid of eight corners: four round its foot and the four above them, in the same order. Its six faces
 * look away from its middle. `skip`: faces left out, by name ("foot", "top", "0".."3" for the sides). */
export function solid(boxes, material, foot, top, skip = []) {
  const mid = [0, 1, 2].map((a) => [...foot, ...top].reduce((x, p) => x + p[a], 0) / 8);
  const out = (pts) => face(boxes, material, pts, sub(pts.reduce((m, p) => [m[0] + p[0] / pts.length, m[1] + p[1] / pts.length, m[2] + p[2] / pts.length], [0, 0, 0]), mid));
  if (!skip.includes("foot")) out(foot);
  if (!skip.includes("top")) out(top);
  for (let k = 0; k < 4; k++) {
    if (skip.includes(String(k))) continue;
    const j = (k + 1) % 4;
    out([foot[k], foot[j], top[j], top[k]]);
  }
}
