// School of Life Sciences (生命科学学院), Xianlin campus, assembled from its parts. Every mesh is generated in code; the plan is OpenStreetMap's outline
// and every height is estimated from photographs (parts/common.js, docs/CONTRACT.md).
import { Builder } from "../kit/gothic.js";
import { body, roof } from "./parts/blocks.js";
import { faces } from "./parts/grey.js";
import { red } from "./parts/red.js";
import { portal } from "./parts/portal.js";

const PARTS = { body, roof, faces, red, portal };

/** The model as one mesh a material. `only`: the names of the parts to build (all when not given). */
export function build(materials, only) {
  const b = new Builder(materials);
  for (const [name, part] of Object.entries(PARTS)) {
    if (only && !only.includes(name)) continue;
    const t0 = performance.now();
    try { part(b); console.log(`part ${name}: ${(performance.now() - t0).toFixed(0)} ms`); }
    catch (e) { console.error(`part ${name} failed: ${e.stack}`); }
  }
  return b.build();
}
