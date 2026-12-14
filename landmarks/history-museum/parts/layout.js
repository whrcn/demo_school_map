// Where the windows and the red columns stand on each wall, in metres along the wall from its start (w.p).
// The wings' long faces are read from photograph 066 (the west wing's north face); the middle block's from 197
// and 198 (the bays round the door and on the top floor) and the web (a solid ground floor with upright windows,
// large windows above). No reference shows the south side or the wings' end walls: they get the same rules, and
// the south side has no door.
import {
  COL, CROSS_WALLS, DEPTH, END_BAY, LENGTH, LIGHT, MID_LIGHTS, MID_PIER, MID_WALLS, PAIR_GAP, SIDE, WIN1,
} from "./common.js";

const near = (a, b) => Math.abs(a - b) < 1e-6;

/** What a wall of the cross is: "front" (the middle block's north side), "back" (its south side), "wing" (a
 * wing's long side), "end" (a wing's end wall) or "return" (the short side of the middle block standing out
 * of a wing). For a wing's side, `free`: whether its free end is at the wall's start (0) or its end (1). */
function kindOf(w) {
  const [s0, d0] = w.a, [s1, d1] = w.b;
  if (near(s0, s1)) return { kind: near(s0, 0) || near(s0, LENGTH) ? "end" : "return" };
  if (near(d0, 0)) return { kind: "front" };
  if (near(d0, DEPTH)) return { kind: "back" };
  return { kind: "wing", free: near(s0, 0) || near(s0, LENGTH) ? 0 : 1 };
}

/** The middle block's bays on a long face (197, 198): the column lines (centres) and each bay's lights, the bay of
 * four lights in the middle, over the door on the north. The face is 22 m long: the bays fill it exactly. */
function midBays(l) {
  const cols = [MID_PIER];
  for (const n of MID_LIGHTS) cols.push(cols[cols.length - 1] + n * LIGHT + COL + 2 * SIDE);
  const k = (l - cols[cols.length - 1] - MID_PIER) / 2;   // 0 for the 22 m face: any misfit is split between the piers
  return { cols: cols.map((c) => c + k), lights: MID_LIGHTS };
}

/** A pair of ground windows centred on m. */
const pair = (m) => [[m - PAIR_GAP / 2 - WIN1, m - PAIR_GAP / 2], [m + PAIR_GAP / 2, m + PAIR_GAP / 2 + WIN1]];
/** The window group filling the bay between two column lines. */
const group = (a, b) => [a + COL / 2 + SIDE, b - COL / 2 - SIDE];

/** For each wall of the cross: { kind, cols (column centres), low (ground windows [s0, s1]), up (upper windows
 * [s0, s1, lights]), door (the door's centre, or null) }. */
export const LOWER = CROSS_WALLS.map((w) => {
  const { kind, free } = kindOf(w);
  const l = w.l, out = { kind, cols: [], low: [], up: [], door: null };
  if (kind === "return") return out;
  let cols, lights = null;
  if (kind === "wing") {
    // from the free end: a plain bay, then three bays to a column just short of the middle block (066)
    const last = l - COL / 2 - 0.05, n = 3, step = (last - END_BAY) / n;
    cols = Array.from({ length: n + 1 }, (_, k) => END_BAY + k * step);
    out.low.push([END_BAY / 2 - WIN1 / 2, END_BAY / 2 + WIN1 / 2]);
    if (free === 1) {
      cols = cols.map((c) => l - c).reverse();
      out.low = out.low.map(([a, b]) => [l - b, l - a]);
    }
  } else if (kind === "end") {
    // not seen: a brick pier at each corner and three bays between, as the wings' sides
    const step = (l - 2 * MID_PIER) / 3;
    cols = Array.from({ length: 4 }, (_, k) => MID_PIER + k * step);
  } else {
    ({ cols, lights } = midBays(l));
  }
  out.cols = cols;
  for (let k = 0; k + 1 < cols.length; k++) {
    const m = (cols[k] + cols[k + 1]) / 2, n = lights ? lights[k] : 3;
    // the middle bay of the north front is the door's (197). Under a bay of two lights, one ground window in its
    // middle (197: the window left of the door surround stands about 1.4 m from it, where one centred window
    // would; a pair would stand nearer).
    if (kind === "front" && k === (cols.length - 2) / 2) out.door = m;
    else if (n === 2) out.low.push([m - WIN1 / 2, m + WIN1 / 2]);
    else out.low.push(...pair(m));
    out.up.push([...group(cols[k], cols[k + 1]), n]);
  }
  return out;
});

/** For each wall of the middle block above the wings' eaves: the top floor's columns and windows. Its north and
 * south sides keep the floors' bays (197, 198: the middle bay of four lights, two beside it); its east and west
 * sides, mostly behind the wings' roofs, are plain brick with a column at each corner. */
export const UPPER = MID_WALLS.map((w) => {
  const along = !near(w.a[0], w.b[0]);
  if (!along) return { kind: "side", cols: [COL / 2 + 0.05, w.l - COL / 2 - 0.05], up: [] };
  const { cols, lights } = midBays(w.l);
  const up = [];
  for (let k = 0; k + 1 < cols.length; k++) up.push([...group(cols[k], cols[k + 1]), lights[k]]);
  return { kind: "face", cols, up };
});
