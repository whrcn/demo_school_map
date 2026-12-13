// The School of the Environment (环境学院), Xianlin campus, Nanjing University. See docs/CONTRACT.md.
import { Builder } from "../kit/gothic.js";
import { core } from "./parts/core.js";
import { north } from "./parts/north.js";
import { west } from "./parts/west.js";
import { east } from "./parts/east.js";
import { entrance } from "./parts/entrance.js";
import { tower } from "./parts/tower.js";
import { glass } from "./parts/glass.js";

const PARTS = { core, north, west, east, entrance, tower, glass };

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
