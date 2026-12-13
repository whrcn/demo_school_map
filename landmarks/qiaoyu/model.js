// Qiaoyu Building (侨裕楼, School of Foreign Studies), Xianlin campus, assembled from its parts. Every mesh is generated
// in code; the plan is OpenStreetMap's outline and every height is estimated from photographs (parts/common.js,
// docs/CONTRACT.md).
import { Builder } from "../kit/gothic.js";
import { body, roof } from "./parts/body.js";
import { walls } from "./parts/walls.js";
import { entrance } from "./parts/entrance.js";
import { passage } from "./parts/passage.js";

export const PARTS = { body, roof, walls, entrance, passage };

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
