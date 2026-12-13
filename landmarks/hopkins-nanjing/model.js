// Hopkins-Nanjing Center (中美文化交流中心), Gulou campus, assembled from its parts. Every mesh is generated in code; the plan is OpenStreetMap's outline
// and every height is estimated from photographs (parts/common.js, docs/CONTRACT.md).
import { Builder } from "../kit/gothic.js";
import { court } from "./parts/court.js";
import { front } from "./parts/front.js";
import { old } from "./parts/old.js";
import { south } from "./parts/south.js";
import { top } from "./parts/top.js";
import { tower } from "./parts/tower.js";

export const PARTS = { tower, top, south, front, court, old };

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
