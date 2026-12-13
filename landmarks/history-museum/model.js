// The University History Museum (校史博物馆), Gulou campus, Nanjing University: the old library of the
// University of Nanking, assembled from its parts. Every mesh is generated in code; the plan is OpenStreetMap's
// outline and every height is estimated from photographs (parts/common.js, docs/CONTRACT.md).
import { Builder } from "../kit/gothic.js";
import { entrance } from "./parts/entrance.js";
import { ridges } from "./parts/ridges.js";
import { roof } from "./parts/roof.js";
import { walls } from "./parts/walls.js";
import { windows } from "./parts/windows.js";

export const PARTS = { walls, windows, roof, ridges, entrance };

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
