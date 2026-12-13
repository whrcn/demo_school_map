// The three blocks: the glass behind every wall and the roofs (core); the stone faces with their bands and slit
// windows, the funnel's two leaning walls with their level lines, the pale wall on the south-east corner and
// the recess in the east face (stone); and the fins of the curved walls on the south and round the court (fins).
//
// No two materials share a plane: each material has its own foot (footOf), its own depth behind the outline and
// its own ends along a wall, a few centimetres from the next one's.
import * as THREE from "three";
import { hash } from "../../kit/gothic.js";
import { BAND, BAND_PROUD, BLOCKS, COURSE, FIN, FUNNEL_LEAN, GLASS_IN, PANEL, RAIL, SKIN, SLIT, STOREY, STOREYS, TOP, footOf } from "./common.js";
import { Boxes, frameOf, inset, planOf, prism, walls } from "./shapes.js";

const NAMES = Object.keys(BLOCKS);
const UNIT = new THREE.BoxGeometry(1, 1, 1).toNonIndexed().attributes.position.array;

/** A solid of six faces with any eight corners, added to `boxes`: `corner(a, b, c)` gives [x, y, z] for a, b, c
 * each 0 or 1 (along the wall, up, out of it), so that a box can lean. */
function solid(boxes, material, corner) {
  const out = (boxes.by[material] ??= []);
  for (let i = 0; i < UNIT.length; i += 3) out.push(...corner(UNIT[i] + 0.5, UNIT[i + 1] + 0.5, UNIT[i + 2] + 0.5));
}

/** A block's walls (shapes.js), each with the run of BLOCKS it comes from. */
function runsOf(name) {
  const list = walls(name);
  let k = 0;
  return BLOCKS[name].flatMap((run) => {
    const n = run.kinds ? run.kinds.filter((kind, j) => j === 0 || kind !== run.kinds[j - 1]).length : 1;
    return list.slice(k, (k += n)).map((wall) => ({ ...wall, run }));
  });
}

/** Where each point of a line is along it, in metres. */
const arcsOf = (line) => line.reduce((out, p, k) => [...out, k ? out[k - 1] + frameOf(line[k - 1], p).l : 0], []);
/** The point `a` metres along the line, moved d out of it. */
function along(line, arcs, a, d) {
  let k = 0;
  while (k < line.length - 2 && arcs[k + 1] < a) k++;
  const f = frameOf(line[k], line[k + 1]), s = a - arcs[k];
  return [line[k][0] + s * f.t[0] + d * f.n[0], line[k][1] + s * f.t[1] + d * f.n[1]];
}

/** The stone skin's levels: storey s goes from level(s) to level(s + 1). They are 2 cm under the floors, so that
 * the skin's ends are not in the plane of a floor or of a band's top. */
const level = (s) => (s === 0 ? footOf("screenGrey") : s * STOREY - 0.02);
/** How far south of its parapet a funnel wall stands at height y, at the funnel's mouth. */
const slant = (y) => FUNNEL_LEAN * (TOP - y);
/** The same at the walls' feet: the south-west block's glass stops there, behind its overhanging wall. */
const REACH = slant(level(0));

/** The glass that every wall stands before, and the flat roofs behind the parapets. */
export function core(b) {
  for (const name of NAMES) {
    const plan = planOf(name);
    let body = plan, upper = null, y = 0;
    for (const { line, run } of runsOf(name)) {
      const p = line[0], f = frameOf(p, line[1]), i = plan.findIndex((q) => frameOf(q, p).l < 1e-6 || (q[0] === p[0] && q[1] === p[1]));
      const at = (s, d) => [p[0] + s * f.t[0] + d * f.n[0], p[1] + s * f.t[1] + d * f.n[1]];
      // under the funnel wall that overhangs, the glass stops at the wall's foot
      if (run.mouth === "start") body = plan.map((q, k) => (k === i ? at(REACH, 0) : q));
      // the recess: the plan of the top storeys has a notch
      if (run.recess) {
        const r = run.recess;
        upper = [...plan.slice(0, i + 1), at(r.from, 0), at(r.from, -r.depth), at(r.to, -r.depth), at(r.to, 0), ...plan.slice(i + 1)];
        y = r.storeys[0] * STOREY;
      }
    }
    if (upper) {
      prism(b, inset(body, GLASS_IN), footOf("glass"), y, "glass");
      prism(b, inset(upper, GLASS_IN), y, TOP - 0.6, "glass");
    } else prism(b, inset(body, GLASS_IN), footOf("glass"), TOP - 0.6, "glass");
    prism(b, inset(upper ?? plan, GLASS_IN + 0.03), TOP - 0.6, TOP - 0.3, "roofGrey");
  }
}

/** A funnel wall, from p to q: level courses, each with a pale line, from the ground to the parapet. The end
 * at the funnel's mouth (`which`: "start" or "end") stands further along `dir` the lower the course is. */
function funnel(boxes, [p, q], which, dir) {
  const n = Math.round(TOP / COURSE);
  for (let k = 0; k < n; k++) {
    const y0 = k ? k * COURSE + 0.01 : level(0), y1 = Math.min(TOP - 0.02, (k + 1) * COURSE + 0.01);
    const d = slant((y0 + y1) / 2), m = which === "start" ? p : q, moved = [m[0] + dir[0] * d, m[1] + dir[1] * d];
    const a = which === "start" ? moved : p, f = frameOf(a, which === "start" ? q : moved);
    boxes.add("screenGrey", a, f, 0, f.l, -SKIN, 0, y0, y1);
    if (k) boxes.add("grey", a, f, -0.02, f.l + 0.02, -0.1, BAND_PROUD, y0 + 0.12, y0 + 0.18);
  }
  const f = frameOf(p, q);
  boxes.add("screenBlack", p, f, -0.05, f.l + 0.05, -SKIN - 0.05, 0.04, TOP, TOP + 0.08);
}

/** The pale wall: upright panels a storey high with fine joints between them, before a darker backing. */
function pale(boxes, line) {
  for (let k = 0; k < line.length - 1; k++) {
    const p = line[k], f = frameOf(p, line[k + 1]);
    boxes.add("grey", p, f, 0, f.l, -0.38, -0.05, footOf("grey"), TOP + 0.03);
    const n = Math.max(1, Math.round(f.l / PANEL.width)), w = f.l / n;
    for (let j = 0; j < n; j++) for (let s = 0; s < STOREYS; s++) {
      // the level joints are just above the floors, so that a panel's end is not in a terrace's plane
      const y0 = s ? s * STOREY + 0.02 + PANEL.joint : footOf("claddingPale"), y1 = s === STOREYS - 1 ? TOP + 0.06 : (s + 1) * STOREY + 0.02;
      boxes.add("claddingPale", p, f, j * w + PANEL.joint / 2, (j + 1) * w - PANEL.joint / 2, -0.2, 0.1, y0, y1);
    }
  }
}

/** The recess `r` in the wall from p (frame f): a terrace with a balustrade at the face, two side walls (the
 * north one with a screen of fins), and bars and a fascia on the glass wall at its back (the glass is core's). */
function recess(boxes, p, f, r) {
  const y0 = r.storeys[0] * STOREY, back = -(r.depth + GLASS_IN), top = TOP - 1;
  boxes.add("grey", p, f, r.from - 0.1, r.to + 0.1, back - 0.2, -0.12, y0 - 0.25, y0 + 0.04);
  // the side walls, stone, with the parapet's dark line
  for (const [s0, s1] of [[r.from - SKIN, r.from], [r.to, r.to + SKIN]]) {
    boxes.add("screenGrey", p, f, s0, s1, back - 0.3, -0.03, y0 - 0.02, TOP - 0.02);
    boxes.add("screenBlack", p, f, s0 - 0.05, s1 + 0.04, back - 0.3, -SKIN - 0.06, TOP, TOP + 0.08);
  }
  // the screen of upright fins on the north side wall
  for (let d = -1; d > back + 0.5; d -= FIN.step) boxes.add("screenSilver", p, f, r.to - 0.25, r.to + 0.01, d - 0.05, d + 0.05, y0 + 0.04, TOP - 0.1);
  // the balustrade along the terrace's edge: fine uprights under a rail
  boxes.add("screenSilver", p, f, r.from, r.to, -0.3, -0.22, y0 + RAIL - 0.05, y0 + RAIL);
  for (let s = r.from + 0.1; s < r.to; s += 0.2) boxes.add("screenSilver", p, f, s - 0.015, s + 0.015, -0.28, -0.24, y0 + 0.04, y0 + RAIL - 0.05);
  // the glass wall at the back: a low dark part, two rows of large panes, and a pale fascia along its top
  // (a sheet of the fin walls' glass before core's: that one mirrors the sky in blotches on so large a wall)
  boxes.add("glassGreen", p, f, r.from + 0.03, r.to - 0.03, back - 0.03, back + 0.03, y0 + 0.05, top + 0.1);
  const n = Math.round((r.to - r.from) / 2.4), w = (r.to - r.from) / n;
  for (let k = 1; k < n; k++) boxes.add("screenSilver", p, f, r.from + k * w - 0.05, r.from + k * w + 0.05, back - 0.05, back + 0.1, y0 + 0.04, top);
  for (const y of [y0 + 2.2, (y0 + 2.2 + top) / 2]) boxes.add("screenSilver", p, f, r.from + 0.01, r.to - 0.01, back - 0.05, back + 0.08, y - 0.05, y + 0.05);
  boxes.add("grey", p, f, r.from + 0.02, r.to - 0.02, back - 0.1, back + 0.3, top, TOP - 0.25);
}

/** The stone faces: a skin with a pale band at the top of each storey and, in a "stone" wall, slit windows set
 * unevenly along it, each a strip of glass with a red-brown panel beside it. */
export function stone(b) {
  const boxes = new Boxes(), W = SLIT.glass + SLIT.panel;
  for (const name of NAMES) {
    const list = runsOf(name);
    list.forEach((wall, w) => {
      const { run } = wall;
      if (wall.kind === "fins") return;
      if (wall.kind === "pale") return pale(boxes, wall.line);
      if (run.funnel) {
        // the mouth moves along the west face beside it
        const face = list[(w + (run.funnel === "end" ? 1 : list.length - 1)) % list.length];
        return funnel(boxes, wall.line, run.funnel, frameOf(face.line[0], face.line[1]).t);
      }
      for (let k = 0; k < wall.line.length - 1; k++) {
        const p = wall.line[k], f = frameOf(p, wall.line[k + 1]);
        const at = (s, d, y) => [p[0] + s * f.t[0] + d * f.n[0], y, p[1] + s * f.t[1] + d * f.n[1]];
        const rec = k === 0 ? run.recess : null;
        // a face that begins at the funnel's mouth begins on a slanting edge: its windows begin after it
        const lo = k === 0 && run.mouth === "start" ? REACH + 0.1 : 0;
        // a piece's end along the wall, for a band or the parapet's line: past the wall's ends, short of others
        const end = (s, by) => (s === 0 ? -by : s === f.l ? f.l + by : s === lo || s === rec?.to ? s + 0.02 : s - 0.02);
        for (let s = 0; s < STOREYS; s++) {
          const y0 = s * STOREY, y1 = y0 + STOREY, a = level(s), c = level(s + 1);
          for (const [from, to] of rec?.storeys.includes(s) ? [[lo, rec.from], [rec.to, f.l]] : [[lo, f.l]]) {
            let done = from;
            if (wall.kind === "stone") {
              let x = from + 1.4 + 3 * hash(p[0], p[1], s, from);
              while (x + W < to - 1.4) {
                boxes.add("screenGrey", p, f, done, x, -SKIN, 0, a, c);
                boxes.add("screenGrey", p, f, x, x + W, -SKIN, 0, a, y0 + SLIT.foot);
                boxes.add("screenGrey", p, f, x, x + W, -SKIN, 0, y0 + SLIT.head, c);
                // the panel goes a little into the pier beside it, so that its end is not a face of its own
                boxes.add("frameRed", p, f, x + SLIT.glass, x + W + 0.05, -0.33, -0.22, y0 + SLIT.foot - 0.05, y0 + SLIT.head + 0.05);
                done = x + W;
                x = done + 1.6 + 3.2 * hash(p[0], p[1], s, x);
              }
            }
            boxes.add("screenGrey", p, f, done, to, -SKIN, 0, a, c);
            boxes.add("grey", p, f, end(from, 0.03), end(to, 0.03), -0.1, BAND_PROUD, y1 - BAND, y1);
            // the dark line along the parapet's top
            if (s === STOREYS - 1) boxes.add("screenBlack", p, f, end(from === lo ? 0 : from, 0.05), end(to, 0.05), -SKIN - 0.05, 0.04, TOP, TOP + 0.08);
          }
          // the bands follow the slanting edge at the funnel's mouth
          const band = (s0, s1) => solid(boxes, "grey", (u, v, d) => { const y = y1 - BAND + v * BAND; return at(u ? s1(y) : s0(y), -0.1 + d * (0.1 + BAND_PROUD), y); });
          if (lo) band((y) => slant(y) - 0.03, () => lo + 0.02);
          if (run.mouth === "end" && k === wall.line.length - 2) band(() => f.l + 0.03, (y) => f.l + 0.04 + slant(y));
        }
        // the skin between the slanting edge and the rest of the face
        const skin = (s0, s1) => solid(boxes, "screenGrey", (u, v, d) => { const y = level(v ? STOREYS : 0); return at(u ? s1(y) : s0(y), (d - 1) * SKIN, y); });
        if (lo) skin(slant, () => lo);
        if (run.mouth === "end" && k === wall.line.length - 2) skin(() => f.l, (y) => f.l + 0.01 + slant(y));
        if (rec) recess(boxes, p, f, rec);
      }
    });
  }
  boxes.flush(b);
}

/** A curved wall whose fins lean: the stone that covers its start, up to an edge that leans with the fins (with
 * the bands and the parapet's line), and the fins, each in one straight piece a storey. */
function leaning(boxes, line, arcs, run) {
  const L = arcs.at(-1), edge = (y) => run.stone - run.lean * y;
  for (let k = 0; k < line.length - 1 && arcs[k] < edge(level(0)); k++) {
    const p = line[k], f = frameOf(p, line[k + 1]);
    const at = (s, d, y) => [p[0] + s * f.t[0] + d * f.n[0], y, p[1] + s * f.t[1] + d * f.n[1]];
    const to = (y, by = 0) => Math.max(0.01, Math.min(f.l + by, edge(y) - arcs[k] + by));
    for (let s = 0; s < STOREYS; s++) {
      const y0 = level(s), y1 = level(s + 1), yb = (s + 1) * STOREY - BAND;
      if (edge(y0) > arcs[k]) solid(boxes, "screenGrey", (u, v, d) => { const y = v ? y1 : y0; return at(u * to(y), (d - 1) * SKIN, y); });
      // the band ends in a small ledge at the edge
      if (edge(yb) > arcs[k]) solid(boxes, "grey", (u, v, d) => { const y = yb + v * BAND; return at(u ? to(y, 0.02) + 0.13 : -0.03, -0.1 + d * (0.1 + BAND_PROUD), y); });
    }
    const s1 = Math.min(f.l, edge(TOP) - arcs[k]);
    if (s1 > 0) boxes.add("screenBlack", p, f, k ? 0 : -0.05, s1, -SKIN - 0.05, 0.04, TOP, TOP + 0.08);
  }
  const levels = [footOf("screenSilver"), ...Array.from({ length: STOREYS - 1 }, (_, n) => (n + 1) * STOREY + 0.07), TOP - 0.1];
  for (let a0 = run.stone + FIN.step; a0 - run.lean * TOP < L; a0 += FIN.step) for (let j = 0; j < levels.length - 1; j++) {
    // a fin stops where the wall does, behind the entrance box
    if (a0 - run.lean * levels[j + 1] >= L) continue;
    solid(boxes, "screenSilver", (u, v, d) => {
      const y = levels[j + v], [x, z] = along(line, arcs, Math.min(L, a0 - run.lean * y) + (u - 0.5) * FIN.width, (d - 1) * FIN.depth);
      return [x, y, z];
    });
  }
}

/** The curved walls: fins from the ground to the top before a curtain wall of dark glass with a grey band at
 * each floor, and a rail along their tops. The fins are upright, or lean where the run says so. */
export function fins(b) {
  const boxes = new Boxes();
  for (const name of NAMES) for (const wall of runsOf(name)) {
    if (wall.kind !== "fins") continue;
    const { line, run } = wall, arcs = arcsOf(line);
    if (run.lean) leaning(boxes, line, arcs, run);
    let s = 0;
    for (let k = 0; k < line.length - 1; k++) {
      const p = line[k], f = frameOf(p, line[k + 1]);
      if (!run.lean) {
        for (; s < f.l; s += FIN.step) boxes.add("screenSilver", p, f, s - FIN.width / 2, s + FIN.width / 2, -FIN.depth, 0, footOf("screenSilver"), TOP - 0.1);
        s -= f.l;
      }
      // the curtain wall behind the fins: darker glass than the slit windows', with a grey band at each floor
      boxes.add("glassGreen", p, f, -0.02, f.l + 0.02, -SKIN - 0.02, -FIN.depth - 0.03, footOf("glassGreen"), TOP - 0.4);
      for (let n = 1; n < STOREYS; n++) boxes.add("screenGrey", p, f, -0.035, f.l + 0.035, -SKIN + 0.02, -0.3, n * STOREY - 0.7, n * STOREY + 0.25);
      // the rail begins where the stone that covers a leaning run's start ends
      const r0 = run.lean ? Math.max(-0.05, run.stone - run.lean * TOP - arcs[k]) : -0.05;
      if (r0 < f.l) boxes.add("screenSilver", p, f, r0, f.l + 0.05, -SKIN + 0.04, 0.05, TOP - 0.35, TOP + 0.02);
    }
  }
  boxes.flush(b);
}
