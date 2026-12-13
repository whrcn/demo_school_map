// The East Building (东大楼), Gulou campus, Nanjing University: its parts, built in order.
import { Builder } from "../kit/gothic.js";
import { entrance } from "./parts/entrance.js";
import { ridges } from "./parts/ridges.js";
import { roof } from "./parts/roof.js";
import { walls } from "./parts/walls.js";
import { windows } from "./parts/windows.js";

const PARTS = { walls, windows, roof, ridges, entrance };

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
