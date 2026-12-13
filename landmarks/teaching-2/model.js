// 公共教学楼二区 (Teaching Building 2), Xianlin campus, Nanjing University. The parts, in the order they are built.
import { Builder } from "../kit/gothic.js";
import { base, undercroft } from "./parts/base.js";
import { box, roof } from "./parts/box.js";
import { deck, galleries } from "./parts/court.js";

const PARTS = { base, undercroft, box, roof, galleries, deck };

export function build(materials, only) {
  const b = new Builder(materials);
  for (const [name, part] of Object.entries(PARTS)) {
    if (only && only !== name) continue;
    const t = performance.now();
    try {
      part(b);
    } catch (error) {
      console.error(`[teaching-2] ${name} failed:`, error);
      continue;
    }
    console.log(`[teaching-2] ${name}: ${(performance.now() - t).toFixed(0)} ms`);
  }
  return b.build();
}
