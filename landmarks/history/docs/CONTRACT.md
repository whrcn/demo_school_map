# Engineering contract (read before writing code)

School of History (历史学院), Xianlin campus (`WAY-358289931` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 106 east, 161.4 north of the campus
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

## Heights (all estimated; `parts/common.js` gives each with what it was read from)
y = 0 is the forecourt at the foot of the entrance's steps. The config's `door` is an anchor in the north-east wing,
(27, -14), not the entrance (see its note).

| What | y (m) | From |
| --- | --- | --- |
| Foot of the walls (`FOOT`) | -4.0 | `pack.py ground` at the anchor: the map's ground is up to 3.0 m under it at the front |
| Ground floor, gate's platform | 0.65 | panorama 84: the doors' foot 2.6 degrees under the level, 20.5 m away; four steps |
| Floors of the second, third and top storeys | 5.2, 9.5, 13.8 | panorama 84: the red bands under them 8.9 and 19.8 degrees up, the top storey's foot band 29.7 to 31.1 degrees, from 20.5 to 20.8 m: storeys of 4.3 m |
| Top storey's foot band | 13.8 to 14.45 | the same |
| Top storey's head band | 17.3 to 17.95 | panorama 84, the eave just over it |
| Eave's fascia | 17.9 to 18.7 | panorama 84: 38.1 to 39.4 degrees up; panorama 60: the south corner's top 20.5 degrees up from 46.7 m, about 18.3 m over the corner's foot |
| Flat roof | 18.55 | under the eave's top; not seen |
| Gate: piers, beam, board, lower eave | 3.9, 4.85 to 5.35, 5.35 to 6.3, 6.95 | panorama 84, cut at bearing 335, 50 degrees wide, about 16 m from the piers |
| Gate: upper tier's eave, ridge | 9.3, 11.7 | panorama 84, cut at bearing 335, 99 degrees wide: 24 and 27 degrees up |

Panorama 84's place is fitted, not as recorded: (33.3, 50.9), 13 m from where it is recorded, its heading reading
19 degrees high (`FIT` in `parts/common.js`). Read from the recorded place (28 m from the front) the eave would be
24.6 m high, storeys of 6 m: the fitted place gives storeys of 4.3 m, which fit a teaching block, and panorama 60 agrees.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the core of the four wings, behind the bays' glass | the outline, inset |
| roof | `parts/body.js` | the flat roof inside the eave | not seen; drawn plainly |
| walls | `parts/walls.js` | brick piers 1.25 m wide, bays 2.5 m wide with grille, sill, window, head and red band in each storey; plain brick at the faces' ends; the top storey's windows between red piers, red walls over the plain ends; the bands round the top storey; the eave | panorama 84 (main front), 56 (north face), 60 (south corner and the south-west face's plain end); the other faces by the same rule |
| walls | `parts/walls.js` | the glazed ground storey of the front's middle four bays | panorama 84 |
| entrance | `parts/entrance.js` | the gate: platform, steps and cheeks, six granite piers, dark red posts, beams, board, brackets, lower and upper tiled roofs, the upper tier | panorama 84 (cuts at bearings 335, 312, 300 and 10) |

The outline is drawn as it is. Panoramas show nothing that disagrees with it, but they show only three of its faces. The
campus map's context has a small block (about 5 by 5 m, 6.5 m high) at about (-26, 14), in the gap between the wings'
ends at the court's south-west opening; it is not part of this outline and is not drawn.
