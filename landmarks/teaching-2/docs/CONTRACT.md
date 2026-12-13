# Engineering contract (read before writing code)

Teaching Building 2 (公共教学楼二区), Xianlin campus (`RELATION-2531861`, `WAY-1518270556` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 80.4 east, -582.5 north of the campus
  origin): **x** east, **y** up from the ground at the door (`door` in the config), **z** south. No turn on the
  map (`rotationY` 0, scale 1). Walls are drawn along the outline's own lines (`../kit/plan.js`: `frameOf`,
  `wallsOf`, `Boxes`), whichever way they run.
- **The plan** is OpenStreetMap's (© OpenStreetMap contributors, ODbL): `RINGS` in `parts/common.js`.
- **The heights** are estimated from photographs (storeys counted; the angle of an edge seen from a known
  distance): each is a named constant in `parts/common.js` with what it was read from. The campus map's own
  height for the block is a rule of thumb, not a measurement.
- The walls go down to `FOOT`: the site stands the model on the map's own ground (SRTM, about 30 m between its
  points), which is coarse.

## Rules
- **Plans go anticlockwise on the map**, so that outward is to the right of the way a wall goes (`frameOf`).
- **Faces of two materials never share a plane**, front, back, top or bottom. Stand one a few centimetres proud
  of the other, end it inside the other's solid, and give each material's solids their own foot and back depth.
  `LANDMARK=<name> npx vitest run tests/landmarks.test.ts -t "faces of different"` must pass.
- **Walls go down to `FOOT`**, and what stands beside a wall (a floor, a step) goes under it.
- **Only the kit's materials** (`../kit/materials.js`). A colour the kit lacks is asked of the lead, not added.
- **Same code, same picture**: no `Math.random`; places chosen by rule come from the kit's `hash`.
- **Budget**: 80,000 triangles and 12 draw calls (one a material) for the whole model, unless the lead says
  otherwise.
- **References** stay outside the repository. No picture of them goes into a commit, an issue or a pull
  request. People, cars, banners and trees in them are not part of the model.
- **Real or absent**: what no reference shows is drawn plainly or after the faces that are shown, and the
  building's card says so (`estimated` in `placement.json`). Nothing is made up to look detailed.
- **The pipeline's stages do not run here** (`data`, `refs`, `refine`, `compare`, `place`): they need the LINZ
  LiDAR and a frame in NZTM. The model is compared with the references by eye, in the viewer's screenshots;
  `placement.json` is written by hand by `place`'s rules and says so.

## Heights (all estimated; metres above the ground at the door)
The door is the foot of the south face where the ground storey stands open behind piers (x 6.9, z 30.6).
`pack.py ground` there: the map's ground under the outline is 1.7 m below the door's (south-west corner) to 1.5 m
above it (in the court), so `FOOT` is -2.5. The stair up to the deck, farther west, would have been the natural
door, but the map's ground there is 1.5 m lower and the court would have been 3.1 m under ground.

| What | Height | Read from |
| --- | --- | --- |
| The deck (floor of the second storey, roof of the low block in the court, the bridge's level) | 4.2 | half the pale base; two storeys counted (panoramas 4, 73) |
| The foot of the brick box | 8.4 | panorama 2, 44.8 m from the south face, about +8.6 degrees |
| The three brick storeys | 9.2, 12.75, 16.3; 3.55 each | panorama 2: the three rows of recesses, 2.9 m tall |
| The parapet's top | 20.9 | panorama 2, about +23.3 degrees (the grid cut) |
| The flat roof behind it | 20.2 to 20.4 | by rule, half a metre under the parapet |

The building is a teaching block: five storeys in all, two pale and three in brick. No second panorama 40 m or
more away shows the top clearly (31 and 93 are behind trees), so the total rests on panorama 2 alone.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| `base` | `parts/base.js` | the two pale storeys' faces with narrow windows; the ways through at the deck (south, east slot, north) | panoramas 4, 35, 73; the north way only glimpsed through the south one |
| `undercroft` | `parts/base.js` | the south-west corner open on piers, the stair to the deck under the tall recess, the open ground storey with its glass wall, the ways' floors, the dark cores | panoramas 2 and 4 |
| `box` | `parts/box.js`, `parts/faces.js` | the brick box's faces with recesses lined in red tile in 4 m bays; the tall recess on the south; the slot on the east; the blank stretch at the east face's north end | panoramas 2, 4, 35 and 73 (north wing's court face); window kinds by rule (`hash`) |
| `roof` | `parts/box.js` | the flat roof behind the parapets | none shows it: by rule |
| `galleries` | `parts/court.js` | the open galleries of the south, east and west wings on the court: tiled balustrade bands, rails, columns, the corridor's back walls | panorama 73 |
| `deck` | `parts/court.js` | the low block in the court and its deck, the parapets with a green coping over the two open wells, the wells' floors | panorama 73 and the outline `WAY-1518270556` |

The outline `RELATION-2531861` is a plain ring of four wings round a court; the photographs agree with it.
The bridge to Teaching Building 1 at the south-east is not in either outline and is not drawn.
