// What the building stands on between its blocks: the platform at the top of the grand steps, the entrance box's
// floor and the court's (one floor, a storey above the plaza), the grand flight down to the plaza on the south,
// the terraces before the east block's fin wall, and the flight down the court's west stem to the passage under
// the west link. The court's north arm is open to a sunk garden a storey below, with a railing along the
// floor's edge. All of it is estimated from photographs (common.js).
import { PLAT, PT, RAIL, STEM, STEPS, TERRACES, VOID_EDGE, footOf } from "./common.js";
import { Boxes, curve, frameOf, inset, prism } from "./shapes.js";

const FOOT = footOf("grey");

/** x on the line through the points where it crosses z (the points' z rising or falling one way). */
function xAt(line, z) {
  for (let k = 0; k < line.length - 1; k++) {
    const [p, q] = [line[k], line[k + 1]];
    if ((z - p[1]) * (z - q[1]) <= 0) return p[0] + ((z - p[1]) / (q[1] - p[1])) * (q[0] - p[0]);
  }
  return line.at(-1)[0];
}
/** z on the line where it crosses x. */
const zAt = (line, x) => xAt(line.map(([px, pz]) => [pz, px]), x);

/** A line of points moved d to its right (outward from a wall that goes anticlockwise on the map). */
function offset(line, d) {
  return line.map((p, k) => {
    const a = frameOf(line[Math.max(0, k - 1)], line[Math.max(1, k)]).n, c = frameOf(line[Math.min(line.length - 2, k)], line[Math.min(line.length - 1, k + 1)]).n;
    const m = [a[0] + c[0], a[1] + c[1]], l = Math.hypot(...m);
    return [p[0] + (m[0] / l) * d, p[1] + (m[1] / l) * d];
  });
}

const pts = (...names) => names.map((n) => PT[n]);
/** The south-west block's curved wall beside the grand flight, from the entrance box southward. */
const WEST_WALL = pts("o10", "o9", "o8", "o7", "o6");
/** How far the floor and the steps go under the walls beside them. */
const UNDER = 0.6;

/** The platform, the entrance box's floor and the court's, as one floor a storey above the plaza; the sunk
 * garden's floor at the plaza's level (its plants are not drawn); and the railing between the two: steel posts
 * and a rail (the glass between the posts is not drawn). */
export function floor(b) {
  const top = STEPS.top - UNDER, cut = STEM.top + UNDER, [v0, v1, v2] = VOID_EDGE;
  const garden = [...pts("i0", "i1", "i2"), v2, v1, v0, ...pts("i13", "i14", "i15", "i16")];
  prism(b, inset(garden.reverse(), -UNDER), FOOT, 0, "grey");
  const boxes = new Boxes();
  for (const [p, q] of [[v0, v1], [v1, v2]]) {
    const f = frameOf(p, q), n = Math.round(f.l / 1.5);
    for (let k = 0; k <= n; k++) boxes.add("screenSilver", p, f, (k * f.l) / n - 0.03, (k * f.l) / n + 0.03, -0.28, -0.22, PLAT - 0.04, PLAT + RAIL);
    boxes.add("screenSilver", p, f, -0.03, f.l + 0.03, -0.29, -0.21, PLAT + RAIL, PLAT + RAIL + 0.05);
  }
  boxes.flush(b);
  const plan = [
    v2, ...pts("i3", "i4", "o11"),
    [STEPS.right0 - UNDER, top], [xAt(WEST_WALL, top), top],
    ...pts("o10", "i5", "i6", "i7"),
    [cut, zAt(pts("i7", "i8", "i9"), cut)], [cut, zAt(pts("i11", "i12"), cut)],
    ...pts("i12"), v0, v1,
  ];
  // inset() takes a plan that goes anticlockwise on the map; this one goes the other way round the court
  prism(b, inset(plan.reverse(), -UNDER), FOOT, PLAT, "grey");
}

/** The grand flight from the platform down to the plaza, and the terraces to its east. */
export function steps(b) {
  const boxes = new Boxes(), n = Math.round(PLAT / STEPS.rise);
  for (let i = 1; i < n; i++) {
    const z0 = STEPS.top + (i - 1) * STEPS.tread, z1 = z0 + STEPS.tread;
    boxes.box("grey", xAt(WEST_WALL, z1) - UNDER - 0.4, STEPS.right0 + (z1 - STEPS.top) * STEPS.spread, FOOT, PLAT - i * STEPS.rise, z0, z1);
  }
  boxes.flush(b);
  const wall = curve(pts("o11", "o12", "o13", "o14", "o15", "o16")).slice(1).flatMap((line, k) => (k ? line.slice(1) : line));
  // the terraces stop half a metre short of the east face's corner, so that their ends are not in its plane
  const [w0, w1] = wall.slice(-2), back = 0.5 / frameOf(w0, w1).l;
  wall[wall.length - 1] = [w1[0] + (w0[0] - w1[0]) * back, w1[1] + (w0[1] - w1[1]) * back];
  const inner = offset(wall, -UNDER);
  for (const [out, height] of TERRACES) prism(b, [...inner, ...offset(wall, out).reverse()], FOOT, height, "grey");
}

/** The flight down the court's west stem, and the passage's floor under the west link. */
export function stem(b) {
  const boxes = new Boxes(), n = Math.round(PLAT / 0.15), tread = (STEM.top - STEM.foot) / n;
  for (let i = 1; i < n; i++) boxes.box("grey", STEM.top - i * tread, STEM.top - (i - 1) * tread, FOOT, PLAT - i * 0.15, -6.5, 4.6);
  boxes.box("grey", -58, STEM.foot + tread, FOOT, 0, -5.5, 5.4);
  boxes.flush(b);
}
