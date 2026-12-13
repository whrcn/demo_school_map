# Engineering contract (read before writing code)

Student Canteens 8 and 9 (学生第八、九餐厅), Xianlin campus (`WAY-99814405` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -256 east, -90 north of the campus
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

## Heights (all estimated; `parts/common.js`)
y = 0 is the south plaza at the foot of the main stair (the door). Panorama 62 stands on the same plaza: the
plinth's foot reads 0.1 m over its ground.

Panorama 62's recorded place and heading do not fit the outline. Its place is fitted to the bearings of the
slab's two ends (A1 at 274.8, A2 at 53.5 degrees as cut) and to their tops being one height: 10.6 m out of the
front, 32.2 m along it from A1 (x 20.1, z 42.1), about 6 m from where it was recorded; its heading reads 7.7
degrees high. Every height below is from that place.

| What | y (m) | Read from |
| --- | --- | --- |
| `FOOT`, the walls' foot | -3.5 | `pack.py ground` at the door: the map's ground 2.8 m lower at the lowest |
| The stair's landing | 0.45 | three steps of 0.15 m (panorama 62) |
| The terrace and the walk on the plinth | 3.45 | panorama 62: the plinth's top +6.0 and +5.9 degrees, 15 and 21 m away (3.2, 3.8 m); 23 steps |
| The red block's floors | 0, 3.5, 7.0 | its three storeys of windows under the soffit (panorama 62) |
| The canteens' floors | 3.45, 7.0 | two storeys of glass between the terrace and the soffit (panorama 62) |
| The soffit (the slab's lower edge) | 10.6 | panorama 62: 11.9 and 11.6 m at the two ends, 10.3 and 10.5 m nearer the middle; the stitching bends its lines |
| The slab's top, the top of the building | 14.0 | panorama 62: +49.8 degrees 10.6 m away (14.1 m), the grey block's corner +30.9 degrees 20.3 m away (13.7 m) |
| The flat roof | 13.3 | by rule, 0.7 m under the parapets (not seen) |

The map's own block height (10.8 m) is a rule of thumb. No panorama 40 m or more away gives a height: panorama
43 (41 m) sees only the slab's top edge over a garden wall, from a sunken court below the plaza, and its
recorded place does not fit the bearings; the panoramas farther away see trees and other buildings.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` | the slab's fascia along the front; the grey block's front with its two slits; the grey skin of the east, back and west faces with slits by rule; the red block's west face with windows by rule; a pale coping | front: panorama 62; the east, back and west faces seen by nothing |
| porch | `parts/porch.js` | the slab and its pale soffit, the skylight strip at the back, the red block's front and return, three white columns, the glazed front west of the stair with its rail, the deep front behind the stair (glass below, grey with a ribbon window above), the glass canopy over the door, the grey block's inner face with its door and window | panoramas 62 and 52 |
| terrace | `parts/terrace.js` | the stone plinth with its low dark opening, the terrace behind it, the stair: three steps, a landing, twenty steps | panorama 62 |
| roof | `parts/roof.js` | the flat roof inside the parapets | not seen; drawn flat |
| (helpers) | `parts/faces.js` | `skin` (a wall with openings, panes set back), `slitsOf` (the slits' rule), `curtain` (glass on a mullion grid) | |

The outline is used as it is: a near rectangle, 58.1 m along the front and 71.7 m deep, whose front is the slab's
edge. The red block stands 3 m inside it under the slab's overhang; the porch is cut into the block behind the
slab. The outline is coarse only in that it says nothing of the porch; nothing is drawn outside it.
