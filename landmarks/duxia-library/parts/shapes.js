// Shapes the parts share: a plan [[x, z], ...] raised between two heights, a curve through points, a plan moved
// inward, and boxes set along a wall that runs any way on the plan (the building is turned 9.5° from north and
// two of its walls are curved, so nothing here is square to x and z).
import * as THREE from "three";
import { BLOCKS, PT } from "./common.js";

/** The plan raised from y0 to y1: its walls and both ends, in `material`. */
export function prism(b, plan, y0, y1, material) {
  // A shape in (x, -z) extruded along +z, then turned so that the extrusion runs up y.
  const s = new THREE.Shape(plan.map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0, 0);
  b.add(g, material);
}

const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);

/** A curve through the points (Catmull-Rom), as a list of stretches, one between each two points, each a line
 * of points about `step` apart that begins and ends on its two points. */
export function curve(pts, step = 1.5) {
  const at = (k) => pts[Math.max(0, Math.min(pts.length - 1, k))];
  const out = [];
  for (let k = 0; k < pts.length - 1; k++) {
    // the ends' missing neighbours are the end points mirrored through themselves
    const p1 = at(k), p2 = at(k + 1);
    const p0 = k > 0 ? at(k - 1) : [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
    const p3 = k + 2 < pts.length ? at(k + 2) : [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
    const n = Math.max(1, Math.ceil(dist(p1, p2) / step)), line = [];
    for (let j = 0; j <= n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      line.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)));
    }
    line[0] = p1; line[n] = p2;
    out.push(line);
  }
  return out;
}

/** A block's walls: [{ kind, line, recess }], each a line of points [[x, z], ...] of one kind, in order round the
 * plan. A stone or blank run is straight between its points; a run of fins or of the pale wall is a curve through
 * them. */
export function walls(name) {
  const out = [];
  for (const run of BLOCKS[name]) {
    const pts = run.pts.map((n) => PT[n]);
    if (run.kind === "stone" || run.kind === "blank") { out.push({ kind: run.kind, line: pts, recess: run.recess }); continue; }
    curve(pts).forEach((line, k) => {
      const kind = run.kinds ? run.kinds[k] : run.kind, last = out.at(-1);
      if (k > 0 && last.kind === kind) last.line.push(...line.slice(1));
      else out.push({ kind, line: [...line] });
    });
  }
  return out;
}

/** A block's plan: the points of its walls in order, each once. */
export function planOf(name) {
  const plan = [];
  for (const { line } of walls(name)) for (const p of line) {
    if (plan.length && dist(plan.at(-1), p) < 1e-6) continue;
    plan.push(p);
  }
  if (dist(plan[0], plan.at(-1)) < 1e-6) plan.pop();
  return plan;
}

/** The unit vector along p to q, and the one to its right on the map (outward, for a plan that goes
 * anticlockwise on the map): with y up these three make a right-handed frame, so a box needs no turning over. */
export function frameOf(p, q) {
  const l = dist(p, q), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
  return { t, n: [-t[1], t[0]], l };
}

/** A closed plan moved inward by d (outward when d is negative): each point along the bisector of its two
 * sides, so that the sides stay d from where they were. */
export function inset(plan, d) {
  const n = plan.length;
  return plan.map((p, k) => {
    const a = frameOf(plan[(k + n - 1) % n], p).n, c = frameOf(p, plan[(k + 1) % n]).n;
    let m = [a[0] + c[0], a[1] + c[1]];
    const ml = Math.hypot(...m);
    if (ml < 1e-6) return p;
    m = [m[0] / ml, m[1] / ml];
    const k2 = d / Math.max(0.3, m[0] * a[0] + m[1] * a[1]);
    return [p[0] - m[0] * k2, p[1] - m[1] * k2];
  });
}

const UNIT = new THREE.BoxGeometry(1, 1, 1).toNonIndexed().attributes.position.array;

/** Boxes set along walls, gathered by material and added to the builder at the end (one geometry a material). */
export class Boxes {
  constructor() { this.by = {}; }
  /** A box on the wall from p toward q: from s0 to s1 along it, from d0 to d1 out of it (negative: inside the
   * outline), from y0 to y1. */
  add(material, p, { t, n }, s0, s1, d0, d1, y0, y1) {
    const out = (this.by[material] ??= []);
    for (let i = 0; i < UNIT.length; i += 3) {
      const s = s0 + (UNIT[i] + 0.5) * (s1 - s0), d = d0 + (UNIT[i + 2] + 0.5) * (d1 - d0);
      out.push(p[0] + s * t[0] + d * n[0], y0 + (UNIT[i + 1] + 0.5) * (y1 - y0), p[1] + s * t[1] + d * n[1]);
    }
  }
  /** A box square to x and z. */
  box(material, x0, x1, y0, y1, z0, z1) {
    this.add(material, [x0, z1], { t: [1, 0], n: [0, 1] }, 0, x1 - x0, z0 - z1, 0, y0, y1);
  }
  flush(b) {
    for (const [material, list] of Object.entries(this.by)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(list, 3));
      b.add(g, material);
    }
    this.by = {};
  }
}
