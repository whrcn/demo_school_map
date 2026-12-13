// Former Residence of He Yingqin (何应钦公馆旧址), Gulou campus, assembled from its parts. Every mesh is generated
// in code; the plan is OpenStreetMap's outline and every height is estimated from photographs (parts/common.js,
// docs/CONTRACT.md). The parts are drawn in a frame square to the outline (parts/common.js, LOCAL), which the
// Builder turns into the map's.
import { Builder } from "../kit/gothic.js";
import { arcade } from "./parts/arcade.js";
import { LOCAL } from "./parts/common.js";
import { entrance } from "./parts/entrance.js";
import { openings } from "./parts/openings.js";
import { roofs } from "./parts/roofs.js";
import { tower } from "./parts/tower.js";
import { walls } from "./parts/walls.js";
import { wing } from "./parts/wing.js";

export const PARTS = { walls, openings, roofs, arcade, wing, tower, entrance };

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
