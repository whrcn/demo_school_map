// Zhongshan Building (中山楼), Gulou campus, assembled from its parts. Every mesh is generated in code; the plan is
// OpenStreetMap's outline and every height is estimated from photographs (parts/common.js, docs/CONTRACT.md).
// The parts are drawn in a frame square to the outline (parts/common.js, LOCAL), which the Builder turns into
// the map's.
import { Builder } from "../kit/gothic.js";
import { LOCAL } from "./parts/common.js";
import { order } from "./parts/order.js";
import { porch } from "./parts/porch.js";
import { roof } from "./parts/roof.js";
import { walls } from "./parts/walls.js";
import { windows } from "./parts/windows.js";

export const PARTS = { walls, windows, order, roof, porch };

/** The model as one mesh a material. `only`: the names of the parts to build (all when not given). */
export function build(materials, only) {
  const b = new Builder(materials);
  b.matrix = LOCAL;
  for (const [name, part] of Object.entries(PARTS)) {
    if (only && !only.includes(name)) continue;
    const t0 = performance.now();
    try { part(b); console.log(`part ${name}: ${(performance.now() - t0).toFixed(0)} ms`); }
    catch (e) { console.error(`part ${name} failed: ${e.stack}`); }
  }
  return b.build();
}
