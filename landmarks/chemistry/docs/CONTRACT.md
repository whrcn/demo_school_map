# Engineering contract (read before writing code)

School of Chemistry and Chemical Engineering (化学化工学院), Xianlin campus (`RELATION-8460599`, `RELATION-9602132`, `WAY-609088088`, `WAY-609088090`, `WAY-609088092` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -497.5 east, 124 north of the campus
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

## The heights (estimated; parts/common.js says what each was read from)
| What | Height (m over the door's ground) | Read from |
| --- | --- | --- |
| A and B: the colonnade's soffit (two storeys behind it) | 10.0 | panorama 10, storeys counted |
| A and B: the loggia storeys' floors | 11.1, 15.3, 19.5 | panorama 10: floor bands at +13.6, +19.1, +24.4 degrees, 4.2 m a storey |
| A and B: the roof's pale band | 24.3 | panorama 10: +29.9 degrees |
| A and B: the dark band round the roof | 26.5 | panorama 10 (+32.2 degrees) and panorama 19 (about 24 m, 140 m off) |
| The bridge block: floors and parapet | 10.6, 14.4, 18.2, 22.0; 26.4 | panorama 10: four rows of windows, its top level with A's |
| C, the terracotta block | 18.5 | panorama 19 (5.3 degrees, about 180 m off); rough |
| E, the link from A to C | 17.65 | nothing: a storey under C |
| D, the stair tower | 30.6 | panorama 19 (7.7 degrees, about 220 m off); panorama 38 |
| FOOT | -9.0 | `pack.py ground`: the map's ground under B is up to 8.4 m under the door's |

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| body | parts/body.js | dark glass cores of A and B behind the loggias and the courts' walls | the outline; the rule of the fronts |
| roofs | parts/body.js | flat grey roofs of A and B | not seen: plain |
| loggias | parts/loggias.js | every outer front of A and B: colonnade of dark stone piers, glazed base, pale fascia, three loggia storeys with terracotta piers, pale floor bands and rails, the grey back wall with doors, the dark band with slits round the roof | panorama 10 (A's and B's south fronts, close), panorama 53 (A's base), panorama 37 (B's west and south), panorama 19 (A's north end, far) |
| courts | parts/courts.js | the two courts' walls: grey, a window a bay in every storey, a parapet | not seen: by rule |
| bridge | parts/bridge.js | the block between B and A: open passage on columns, a storey with small red-framed windows, a pale band, four storeys of windows in red panels in a warm grey grid | panorama 10; its depth a guess; no outline in OpenStreetMap |
| east | parts/east.js | C (terracotta box over a glazed ground storey, windows on its east face, north face blank), E (grey link), D (pale stair tower, glass strips, open glazed top) | panoramas 18, 75 (C from the garden), 86 (C's east face through trees), 38 and 19 (D) |
| entrance | parts/entrance.js | the main entrance in A's south front: steps, the doors' frames, a pale canopy | panoramas 10 and 53 |
