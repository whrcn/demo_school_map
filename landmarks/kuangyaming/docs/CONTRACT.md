# Engineering contract (read before writing code)

Kuang Yaming Honors School (匡亚明学院), Xianlin campus (`WAY-369860110` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 197.1 east, -97.8 north of the campus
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

## The heights (all estimated; `parts/common.js`)
| What | y (m over the door's ground) | Read from |
| --- | --- | --- |
| `FOOT`, the walls' foot | -5.0 | `pack.py ground` at the door: the map's ground is 4.3 m lower at the west corner |
| Ground floor | 0.45 | three steps at the entrance (drawn after the usual) |
| Floors | 0.45, 4.85, 8.85 | four storeys counted in panorama 72; a teaching block's storeys (4.4 m, 4.0 m, 4.0 m) |
| Grey string course | 12.85 to 13.15 | panorama 72 (the red storey's base reads at 0.8 of the eave's height) |
| Red top storey | 13.15 to 16.6 | panorama 72 |
| Soffit, fascia | 16.6; 16.45 to 17.25 | panorama 72 (eave at +42.9 degrees where the face is nearest; read with the plan's 19.8 m it gives 20 m, storeys of 4.7 m, too tall: the storey count is trusted) |
| Roof | eave 17.25, ridge about 22.6 | hipped, 26 degrees: panorama 40 sees the roof's slopes 1.5 degrees over the eave from 56 m |

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the core of the U, cut back under the porch and behind the loggias | the outline |
| walls | `parts/walls.js` | on every side: grey plinth, three storeys of grey brick with set-back windows and grey sills, grey string course, the red top storey set back 0.25 m with paired windows; on the south-west face the loggias (from A1 to about 35 m), the blank south end (8.4 m) | panorama 72 (south-west face); panorama 40 (west corner); the other faces by the same rule |
| entrance | `parts/entrance.js` | the porch on the south-west face: four grey piers, a beam, a dark glass wall in frames, a floor and three steps | panorama 72 |
| roof | `parts/roof.js` | the deep flat eave (pale soffit, white fascia) and a hipped dark grey roof on each of the U's three bars at one slope | panoramas 72 and 40 |

The outline disagrees with panorama 72 as recorded: the face seen from it runs some 12 degrees off the outline's
south-west face, and its south end is where the outline's would be only if the panorama stood about 14 m further
north-west along the face, its heading turned 14 degrees. With that place the drawn face matches the photograph's
corner, eave line and far end within a few pixels; the outline is kept.
