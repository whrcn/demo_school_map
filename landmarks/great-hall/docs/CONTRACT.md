# Engineering contract (read before writing code)

Great Hall (大礼堂), Gulou campus (`WAY-88778619` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16774.4 east, -6828.8 north of the campus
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

## The heights (all estimated; `parts/common.js` holds each with its source)
The scale is Commons 152's: the east front, straight on, is the outline's east side (18.6 m), about 77 px a metre
on a 1540 px copy; the six risers of the steps (0.9 m) give the same. Parts set back are read with the camera put
about 25 m off (the front fills about 0.7 of the picture with a usual lens). No panorama sees the building
through the trees, so none checks a height. Two storeys above ground (zh.wikipedia) fit: an aisle's wall about
5.3 m, the nave's eaves about 7.3 m.

| what | height above the ground at the steps' foot | read from |
| --- | --- | --- |
| door's sill (top of six steps) | 0.9 m | 152 |
| doors' head | 3.7 m | 152 |
| small roof over the doors | eaves 4.0 m, top 5.15 m | 152 |
| upper windows | 5.4 to 6.7 m | 152 |
| towers' cornice; their gables' top | 5.3 to 5.6 m; 7.9 m (tiles to about 8.3 m) | 152, 100 |
| aisles' walls; their roofs against the nave | 5.3 m; 7.0 m | 152 |
| main eaves' edge (at the middle of a side) | 7.35 m | 152 |
| main gable's foot; ridge's top | about 9.0 m; 12.05 m | 152 |

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the nave and the two aisles in grey-blue brick, pale bands, the aisles' windows, the west end | 152, 100 (the aisles' east ends); sides and west end by rule |
| front | `parts/front.js` | the two towers with their cornices, pale gables with round panels and small roofs; the recess with three doors, lintel band, small roof, three windows; the steps and their cheeks | 152, 100, 255 |
| roof | `parts/roof.js` | the main hip-and-gable roof with its dark red gables; the aisles' lean-to roofs, hipped at the ends | 152, 100, 255; zh.wikipedia (hip-and-gable main roof) |
| shapes | `parts/shapes.js` | the building's frame; faces, beams, windows, walls and tiled slopes | after ../north-building/parts/shapes.js |

The outline is a plain rectangle; the towers' faces stand on its east side and everything else inside it, but
the steps (1.8 m out of the east side) and the eaves. Not drawn: the two gold characters between the upper
windows, the ridge ornaments' carving, trees, lamps and the bicycle shelter.
