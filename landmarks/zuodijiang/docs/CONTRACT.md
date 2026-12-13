# Engineering contract (read before writing code)

Zuo Dijiang Building (左涤江楼), Xianlin campus (`WAY-187964913` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 124.5 east, -762.7 north of the campus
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
| What | Height | Read from |
| --- | --- | --- |
| `FOOT`, the walls' foot | -1.0 m | `pack.py ground` at the door: the map's ground under the outline is 0.4 m below the door's to 0.5 m above it |
| `GROUND`, the ground storey | 5.0 m | panorama 88: the soffit over the south face's set-back storey at about 6 m (10.8 m away, +22.5°); panorama 11: the north face's ground band's head at 4.4 m |
| `STOREY`, the four upper storeys | 3.3 m each | panorama 11, 21.9 m from the west wing's north-east corner: the bands' heads 2.8 to 3.3 m apart; checked by drawing the model from the panorama's place |
| `ROOF`, the roof behind the parapet | 18.2 m | `GROUND` + 4 `STOREY` |
| `TOP`, the parapet's top | 18.9 m | panorama 11: 18.6 m (north-east corner, +37.8° at 21.9 m), 19.0 m (middle), 19.4 m (north-west corner, +32.1° at 28.3 m); the model from the panorama's place matches the photograph at 18.9 m |
| The entrance block | 10.4 m, its band from 8.6 m | panorama 11, about 34 m away: two storeys of fins under a band |

Five storeys are counted all round. The map's own 18 m block height was not used.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| `body` | `parts/body.js` | the window wall (dark glass) behind the brick, 0.45 m behind the outline; on the south face the ground storey's glass 2.4 m farther back | panoramas 11, 88 |
| `roof` | `parts/body.js` | the flat roof behind the parapet | not seen: plain |
| `undercroft` | `parts/body.js` | the south face's ground storey: slender grey fins 0.45 m apart, grey piers about 12 m apart, a rail at the doors' head, the dark red soffit over it | panorama 88 (its middle); the rest by the same rule |
| `faces` | `parts/faces.js` | dark red walls: plinth, the brick between the window bands, the parapet; in each band nine thin red louvres with posts every bay (about 3.6 m) before pale grey panels | panoramas 11, 26, 88; the east wing's north face, the east face and the west face by the same rule |
| `entrance` | `parts/entrance.js` | the dark grey entrance block in the inner corner: glass behind fins, a plain band (the name's, without its words), a dark canopy over the doors, two steps | panorama 11 |

The outline is OpenStreetMap's. It leaves out the entrance block, which stands 4.5 m out of the inner corner; it is
drawn outside the outline. Panorama 88 shows no full-height wall over the outline's south-west part (west of
about x -14 on the south face), where trees hide the lower storeys; panorama 88's place is uncertain and the
outline is kept.
