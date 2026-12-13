# Engineering contract (read before writing code)

School of the Environment (环境学院), Xianlin campus (`RELATION-2534398`, `WAY-608727831`, `WAY-608727832` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -500.6 east, -43.2 north of the campus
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

## The heights (estimated; `parts/common.js`)
| What | Height above the door's ground | Read from |
| --- | --- | --- |
| Base storey (grey brick) | 0 to 4.2 m | storeys counted in panoramas 10, 38, 64, 69 |
| Storeys 2 to 6 | 3.9 m each, roof at 23.7 m | the 4 m bay; six storeys on every face |
| Parapet | 24.7 m | panorama 37 (+25 to +27 m), panorama 10 (+24.4 m), panorama 64 (wings and glass block at one angle) |
| Entrance portal | 15.9 m | three storeys above the landing, panorama 38 |
| Grand steps | 4.2 m, 24 risers | panorama 38 |
| North-east stair tower | 33.7 m | panorama 76: 10.4 m above the roof |
| West glass tower | 39.7 m | panorama 37: about 15 m above the parapet |
| Glass block over the south court | bands from 9.6, 14.3 and 19.0 m, faces at d 52.2, 54.2, 56.2 | angles in panorama 64 |

`FOOT` is -9 m: `pack.py ground` puts the map's ground from 8.0 m below the door (the west end) to 2.0 m above
it (the east bar's east end).

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| core | `parts/core.js` | the glass core behind every wall, the flat roofs, the passage through the north bar with its columns | outline; panorama 10 (the passage) |
| north | `parts/north.js` | the north face on the road: four red brick frames over a storey on columns and the grey base, the grey bays, the centre with its pergola | panorama 10 |
| west | `parts/west.js` | the south face's three framed bays, the west face with the glass tower, the walls of the west court | panoramas 64, 37; the court not seen |
| east | `parts/east.js` | the east bar's pale grid with red panels, the east wing's salmon south end, the middle court's walls, the bridge | panoramas 38, 69, 64, 76 |
| entrance | `parts/entrance.js` | the grand steps, the stone portal, the glass wall of the hall | panorama 38 |
| tower | `parts/tower.js` | the north-east stair tower with its lantern and open frame, the glass strip and landings, the end wall | panoramas 38, 76 |
| glass | `parts/glass.js` | the glass block over the south court's mouth: three bands, each wider and further forward, over a canopy and the storey on the bridge | panorama 64; its back not seen |
| (shared) | `parts/walls.js` | the kinds of wall: grey base, punched, grid, slits, curtain, frame with screens, columns, parapet | all of the above |

The outline is OpenStreetMap's and fits the photographs; it maps the bridge (`WAY-608727832`) but not the glass
block over it, which is drawn inside the court's mouth from the photographs.
