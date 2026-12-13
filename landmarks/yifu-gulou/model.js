// Shaw Hall (逸夫馆), Gulou campus, assembled from its parts: the tower (outline B), its name block over the east end,
// the entrance block and the low wings and the hall (outline C), the low block at the tower's foot (outline A).
// Every mesh is generated in code; the plan is OpenStreetMap's outline and every height is estimated from photographs
// (parts/common.js, docs/CONTRACT.md).
import { Builder } from "../kit/gothic.js";
import { annex } from "./parts/annex.js";
import { crown } from "./parts/crown.js";
import { entrance } from "./parts/entrance.js";
import { hall } from "./parts/hall.js";
import { tower } from "./parts/tower.js";
import { wings } from "./parts/wings.js";

export const PARTS = { tower, crown, wings, entrance, hall, annex };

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
