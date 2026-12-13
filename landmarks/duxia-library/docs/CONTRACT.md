# Engineering contract (read before writing code)

Du Xia Library (杜厦图书馆; `RELATION-14737621` on the campus map), on Nanjing University's Xianlin campus,
drawn in three.js from code alone. Zero-build ES modules, three.js through the import map of the shared
viewer, `../pipeline/viewer/index.html`. No external 3D models or image textures: every mesh and texture is
generated in code. Photographs are **references only**; nothing is traced or sampled from them into the
model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About must say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 178.2 east, -375.3
  north of the campus origin): **x** east, **y** up from the plaza at the foot of the grand steps on the
  south (`door` x 10, z 50), **z** south. No turn on the map (`rotationY` 0, scale 1). The building itself is
  turned about 9.5° from north and two of its walls are curved, so no wall is square to x or z: walls are
  drawn along the outline's own lines (`parts/shapes.js`, `Boxes`, `frameOf`).
- **The plan** is OpenStreetMap's (© OpenStreetMap contributors, ODbL): the outer ring `o0`..`o21` and the
  ring round the court `i0`..`i16`, in `parts/common.js` (`PT`). It is three blocks round a court shaped like
  a Y, joined by three glass links (`BLOCKS`, `LINKS`): the north-west block, the south-west block, the east
  block; the west link at the back of a funnel between the two west blocks, the entrance box between the two
  south wings, the north link at the back of a notch on the north.
- **The heights** (y, metres; all estimated, within about 2 m), from the angle of each edge in panoramas
  taken 29 to 108 m away and the distance to it on the map: the three blocks' parapets about 24 m above the
  plaza, level; five storeys counted on the west and east faces, so 4.8 m each (`STOREY`, `TOP`); the
  platform at the top of the grand steps, the entrance box's floor and the court's one storey up (`PLAT`); the
  entrance box's top at about two thirds of the blocks' height (`ENT_TOP` 16.8 m); the west link's glass from
  the passage's ceiling to one storey below the parapets (`LINK_TOP` 19.2 m). OpenStreetMap's own tag (four
  levels, 18 m by the map's rule) is too low.
- **Estimated in round 1**, each from one view: the funnel walls lean 0.16 m for each metre of height at the
  funnel's mouth (`FUNNEL_LEAN`; from the west, 50 m away); the south-west wing's fins and stone edge lean
  0.27 m a metre (`lean`, `stone` in `BLOCKS`; from the south, 155 m away); the east recess is 8 m deep
  (`recess.depth`; from the east, 95 m away); the entrance box stands 3 m before the line o10 to o11
  (`ENTRANCE`; from the plaza it is about 24 m wide, and the gap between the wings is 19 m); the edge of the
  court's floor at the sunk garden (`VOID_EDGE`; from inside the court).
- Each material's solids end at their own depth under the ground, 3 cm apart (`footOf`), from y = -2 down.
- The walls go down to y = -2 (`FOOT`): the site stands the model on the map's own ground (SRTM, about 30 m
  between its points), which is coarse.
- The sizes every part shares go in `parts/common.js` (the lead's). If a size there is wrong, say what
  shows it and report it; do not keep a private copy.

## What is drawn, and from what
| Part (`model.js`) | File | What | Source |
| --- | --- | --- | --- |
| `core` | `parts/blocks.js` | the glass behind every wall (notched at the east recess, cut back under the funnel wall that overhangs), the flat roofs | plan; roofs not seen (estimated) |
| `stone` | `parts/blocks.js` | grey stone faces, a pale band a storey, slit windows with a red-brown panel, the parapets' dark line; the funnel's two leaning walls in level courses with a pale line each; the pale wall's panels and joints; the east recess (terrace, balustrade, side walls, the north one with fins, bars and a fascia on its glass) | west, east and south views; windows placed by rule; the north faces not seen |
| `fins` | `parts/blocks.js` | fins before a dark curtain wall on the two curved south walls and round the court: upright, but leaning on the south-west wing, where stone covers the wall's start up to an edge that leans with them | south views, the court's panorama; spacing estimated |
| `links` | `parts/links.js` | the west link over its passage, the entrance box in its white frame with the door portal, the north link; glass in squares of 1.4 m (links) and panes of 2.2 by 1.8 m (entrance) | west and south views; the north link's outside not seen; the doors' leaves estimated |
| `floor`, `steps`, `stem` | `parts/ground.js` | the platform and the court's floor, the sunk garden's floor in the court's north arm and the railing at its edge, the grand flight and the terraces east of it, the flight down the court's west stem | south views, the court's panorama; all estimated |

`landscape.js` is a flat plaza for the viewer only; the site does not draw it.

## Rules
- **One writer per file.** A part's file belongs to the agent given it; `parts/common.js`, `parts/shapes.js`,
  `model.js`, the config and these documents are the lead's.
- **Plans go anticlockwise on the map**, so that outward is to the right of the way a wall goes
  (`frameOf`): a box set along a wall then needs no turning over.
- **Faces of two materials never share a plane.** Stand one a few centimetres proud of the other, or end it
  inside the other's solid. This holds for backs, ends, tops and bottoms too, seen or not: each material has
  its own foot (`footOf`), its own depth behind the outline and its own ends along a wall, and the stone
  skin's storeys end 2 cm under the floors. The check: `LANDMARK=duxia-library npx vitest run
  tests/landmarks.test.ts -t "faces of different"`.
- **Walls go down to `FOOT`**, and what stands beside a wall (a floor, a step) goes under it (`UNDER`).
- **No new kit material without need.** The model uses the kit's `screenGrey` (stone), `grey` (bands, floors,
  steps), `frameRed`, `claddingPale`, `screenSilver`, `screenBlack`, `glass`, `glassGreen`, `roofGrey`
  (`glassPale` no longer: it mirrors the sky in bright blotches on a large wall). A new roof, pane or opening material needs its part in `LIGHT_ROLE` (`src/scene/landmarks.ts`).
- **Same code, same picture**: no `Math.random`; the windows' places come from the kit's `hash`.
- **Budget**: 80,000 triangles and 12 draw calls (one a material) for the whole model. Round 0: 41,336
  triangles, 10 draw calls. Round 1: 50,988 triangles, 9 draw calls; it builds in about 50 ms.
- **References** stay outside the repository (panoramas and Commons photographs in a folder beside it). No
  picture of them goes into a commit, an issue or a pull request. People, cars, banners and trees in them
  are not part of the model.
- **The pipeline's stages do not run here** (`data`, `refs`, `refine`, `compare`, `place`): they need the
  LINZ LiDAR, a frame in NZTM and Python packages this port has not installed. The model is compared with
  the references by eye, in the viewer's screenshots; `placement.json` is written by hand by `place`'s rules
  and says so. Changing that is a change to the shared pipeline: options with defaults, the other landmarks'
  pictures identical.

## Rounds
- Round 0 (2026-12-13): the rough model: the three blocks, links, fins, stone faces with windows by rule,
  the steps, terraces and court floor. `site: false`. The viewer's shadow box takes the config's `extent`
  (default as before), since this building is wider than the box.
- Round 1 (2026-12-13): the faces check passes (18 pairs of materials shared planes in round 0, most of them
  under the ground and behind the fins). Drawn: the funnel walls' lean and level lines; the leaning fins and
  stone edge of the south-west wing; the entrance box before the wings, its deeper frame, door portal and
  calm glass; the east recess set back; the pale wall's joints; the sunk garden and its railing. All three
  links now use `glassGreen`. `parts/shapes.js` is as it was: what a part needs beyond it (`runsOf`, `solid`,
  `along`) is in `parts/blocks.js`. The site is the lead's decision.
