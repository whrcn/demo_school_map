// School of Chemistry and Chemical Engineering (化学化工学院), Xianlin campus, assembled from its parts. Every mesh is generated in code; the plan is OpenStreetMap's outline
// and every height is estimated from photographs (parts/common.js, docs/CONTRACT.md).
import { Builder } from "../kit/gothic.js";
import { body, roofs } from "./parts/body.js";
import { loggias } from "./parts/loggias.js";
import { courts } from "./parts/courts.js";
import { bridge } from "./parts/bridge.js";
import { east } from "./parts/east.js";
import { entrance } from "./parts/entrance.js";

const PARTS = { body, roofs, loggias, courts, bridge, east, entrance };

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
