// Shapes for a building drawn on its plan: a plan [[x, z], ...] raised between two heights, a curve through
// points, a plan moved inward, boxes set along a wall that runs any way on the plan, and a pitched roof on four
// corners. For a model whose frame is the campus map's (x east, y up, z south) and whose walls are not square to
// x and z: one drawn on OpenStreetMap's outline of its building, as Nanjing University's are.
import * as THREE from "three";

const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);

/** Whether a closed plan goes anticlockwise on the map (seen from above, north up). */
export function anticlockwise(plan) {
  let a = 0;
  for (let k = 0; k < plan.length; k++) {
    const p = plan[k], q = plan[(k + 1) % plan.length];
    a += p[0] * -q[1] - q[0] * -p[1];
  }
  return a > 0;
}

/** The plan going anticlockwise on the map, so that outward is to the right of the way each wall goes. */
export function orient(plan) {
  return anticlockwise(plan) ? plan : [...plan].reverse();
}

/** The plan raised from y0 to y1: its walls and both ends, in `material`. `holes`: plans cut out of it (courts). */
export function prism(b, plan, y0, y1, material, holes = []) {
  // A shape in (x, -z) extruded along +z, then turned so that the extrusion runs up y.
  const s = new THREE.Shape(plan.map(([x, z]) => new THREE.Vector2(x, -z)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0, 0);
  b.add(g, material);
}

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

/** The wall from p to q: the unit vector along it (t), the one to its right on the map (n: outward, for a plan
 * that goes anticlockwise on the map) and its length (l). With y up, t, y and n make a right-handed frame, so a
 * box set along the wall needs no turning over. */
export function frameOf(p, q) {
  const l = dist(p, q), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
  return { t, n: [-t[1], t[0]], l };
}

/** The walls of a closed plan, in order: [{ p, q, t, n, l }]. */
export function wallsOf(plan) {
  return plan.map((p, k) => ({ p, q: plan[(k + 1) % plan.length], ...frameOf(p, plan[(k + 1) % plan.length]) }));
}

/** A closed plan (anticlockwise on the map) moved inward by d (outward when d is negative): each point along
 * the bisector of its two sides, so that the sides stay d from where they were. */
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

/** Boxes set along walls, and flat faces, gathered by material and added to the builder at the end (one
 * geometry a material). */
export class Boxes {
  constructor() { this.by = {}; }
  /** A box on the wall from p along frame { t, n }: from s0 to s1 along it, from d0 to d1 out of it (negative:
   * inside the outline), from y0 to y1. */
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
  /** A flat triangle of points [x, y, z], seen from its front when they go anticlockwise. */
  tri(material, a, b, c) {
    (this.by[material] ??= []).push(...a, ...b, ...c);
  }
  /** A flat face of four points [x, y, z], seen from its front when they go anticlockwise. */
  quad(material, a, b, c, d) {
    this.tri(material, a, b, c);
    this.tri(material, a, c, d);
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

/**
 * A pitched roof on four corners [[x, z], ...] that go anticlockwise on the map, from the eaves at y up to a
 * ridge `rise` higher along the middle of the longer way. `hip` says how far each end of the ridge stands in from
 * its end wall, as a part of half the roof's width: 1 a hipped roof whose four slopes are as steep as one
 * another, 0 a ridge to both ends, whose two upright ends are drawn in `gable` when that material is given.
 * `over` moves the eaves outward (it lowers nothing: give y for the eaves' edge). Only the slopes are drawn: the
 * roof stands on a solid whose top is below it.
 */
export function pitchedRoof(boxes, material, corners, y, rise, { hip = 1, gable = null, over = 0 } = {}) {
  let c = over ? inset(corners, -over) : corners;
  if (dist(c[0], c[1]) < dist(c[1], c[2])) c = [c[1], c[2], c[3], c[0]];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m1 = mid(c[3], c[0]), m2 = mid(c[1], c[2]), l = dist(m1, m2);
  const u = [(m2[0] - m1[0]) / l, (m2[1] - m1[1]) / l];
  const back = Math.min(l * 0.49, (hip * dist(c[1], c[2])) / 2);
  const at = (p, h) => [p[0], h, p[1]];
  const r1 = at([m1[0] + u[0] * back, m1[1] + u[1] * back], y + rise), r2 = at([m2[0] - u[0] * back, m2[1] - u[1] * back], y + rise);
  const [a, b, d, e] = c.map((p) => at(p, y));
  boxes.quad(material, a, b, r2, r1);
  boxes.quad(material, d, e, r1, r2);
  const ends = back > 1e-6 ? material : gable;
  if (ends) {
    boxes.tri(ends, e, a, r1);
    boxes.tri(ends, b, d, r2);
  }
}
