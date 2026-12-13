# Engineering contract (read before writing code)

Student Canteens 4, 5 and 6 (学生第四、五、六餐厅), Xianlin campus (`WAY-99814434` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -288.9 east, -697.7 north of the campus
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
y = 0 is the east plaza at the foot of the main stair (the door). The plaza is one level: the fourth canteen's
door under the glass block is at y = 0 too.

| What | y (m) | Read from |
| --- | --- | --- |
| `FOOT`, the walls' foot | -3.5 | `pack.py ground` at the door: the map's ground 2.8 m lower at the lowest |
| The three canteens' floors (fourth, fifth, sixth) | 0, 5.0, 10.0 | the glass block's bands, panorama 9 (42 to 44 m): +10.2, +15.3, +19.8 degrees from the road 2.2 m below the plaza |
| The terrace before the porch | 4.5 | panorama 48: the plinth's top +6.4, the columns' feet +5.5 degrees, about 30 m away; 30 steps of 0.15 m |
| The glass block's curtain wall | 7.0 to 14.8 | panorama 9, as above |
| The glass canopy in the porch | 13.6 | panorama 48: about two thirds up the columns (rough) |
| The slab's underside, and its top and the parapets' | 15.0, 17.0 | panorama 9: the slab's front edge +21.4 and +24.6 degrees about 39 m away |
| The flat roof | 16.0 | by rule, a metre under the parapets |

The map's own block height (10.8 m) is a storey count's rule of thumb and is far too low: three canteen
storeys of 5 m and the deep slab make 17 m.

The panoramas' recorded places and headings disagree with the outline by up to about 15 degrees (panorama 9) and
perhaps 10 m (panorama 48); the heights above are from the bearings scaled to the outline, so each is good to
about a metre.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` | the grey skin of every wall but the east front's glass block and porch; square windows by rule; the slot in the south face glazed | north block's front and north face: panoramas 48, 12; south block's front: 48, 9; slot and south-east corner: 70; the rest seen by nothing, drawn by the same rule |
| front | `parts/front.js` | the glass block's front: white-tiled wall, the fourth canteen's glazed front and canopy, the fifth canteen's door at the terrace, the two-storey curtain wall; the porch's grey and glass walls, its inner stair and landing, its glass canopy, the four white columns | panoramas 48 and 9 |
| terrace | `parts/terrace.js` | the terrace deck on its white-tiled plinth, its glass balustrade, the main stair of 30 steps | panoramas 48 and 9 |
| roof | `parts/roof.js` | the flat roof, the deep slab over the whole east front, the fin at its north end, the beams over the porch | panoramas 48, 9, 12 |
| (helpers) | `parts/faces.js` | `greyFace` (skin with windows by rule), `curtain` (glass on a mullion grid) | |

The outline is used as it is. The east front's three stretches (A12-A13, the porch's mouth A13-A16, A16-A17) lie
on one straight line, and the south block (A10, A11) stands 3.76 m before it: the slab reaches as far. The fin
at the north end that carries the slab there is not in the outline; panorama 48 shows it.
