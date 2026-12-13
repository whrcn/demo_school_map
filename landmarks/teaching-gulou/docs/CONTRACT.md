# Engineering contract (read before writing code)

Teaching Building (教学楼), Gulou campus (`WAY-88778622` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16806 east, -6861.2 north of the campus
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

## The plan and the heights (all estimated; `parts/common.js` gives each its source)
The outline is square to within 0.1 m and turned 8 degrees from the map's axes; the parts are drawn in a frame
square to it (`LOCAL`): u along the main block's north side from its west corner (A10), w to the south. The main
block is 75.3 m by 15.2 m; the west wing 31.3 m by 14.1 m, set 7.0 m back from its north side; the east wing
29.7 m by 14.1 m, set 8.1 m back. The plan is symmetrical about the main block's middle.

One reference shows the building: Wikimedia Commons 191, the north side's middle, from the north, close and
looking up. Storeys are counted in it and given 3.9 m each; the rest is read by scale from the nearer pier of the
entrance bay (about 48 px a metre in a 1600 px copy).

| what | metres over the doors' sill (y = 0) | read from |
| --- | --- | --- |
| walls' foot (`FOOT`) | -1.5 | `pack.py ground`: the map's ground under the outline 0.6 m below to 0.8 m above the door's |
| ground floor of the main block and wings (`FLOOR`), top of the pale base | 2.4 | 191: the base's top 0.6 of a storey over the doors' sill |
| window rows | sills 3.4, 7.3, 11.2; heads 5.65, 9.55, 13.45 | 191: three rows, 2.25 m tall, 1.0 m over each floor |
| flat roof | 14.4 | estimated: a slab over the third storey |
| parapet's coping (`TOP`) | 15.2 | 191: about 2.1 m over the top row's heads |
| canopy over the doors | 4.2 to 5.1 | 191 |
| the bay's piers (`PIER_TOP`) | 17.2 | 191: 4.3 storeys over the doors' sill at both piers |
| the brick block over the bay's middle (`ATTIC_TOP`) | 19.6 | 191: 2.4 m over the piers' copings, set back |

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` | grey brick walls of the main block and wings to the parapet, cut by the columns of windows; the pale grey base with its pale band; the pale band over the top row; the pale coping | 191 for the north side; the other sides by its rule |
| windows | `parts/windows.js` | columns of three windows (dark grey steel frames, three lights and a transom) with pale panels between; a low window in the base under each column | 191 (spacing 3.8 m from its west part); their number on every side by rule |
| bay | `parts/bay.js` | the entrance bay: brick piers with the stair's windows and pale bands, the pale middle with three doors, a canopy, two rows of windows and three round-headed ones in pale rings, the raised brick block over it | 191; its place at the middle of the north side by the plan's symmetry; its depth (6 m) estimated |
| roofs | `parts/roofs.js` | flat dark grey roofs inside the parapets | estimated: no reference shows a roof |

The entrance bay's piers stand 0.6 m and its canopy 2.4 m before OpenStreetMap's line: they are part of the wall.
