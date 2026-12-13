# Engineering contract (read before writing code)

Department of Philosophy (哲学系), Xianlin campus (`RELATION-2531766` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 70 east, -103.4 north of the campus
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

## Heights (all estimated; metres over the road at the foot of the front steps, y = 0)
| What | Height | Read from |
| --- | --- | --- |
| Ground floor, portal's floor | 1.2 | panorama 40: about eight steps of 0.15 m |
| Four storeys | floors 1.2, 5.7, 9.6, 13.5 | panorama 40: four storeys counted on the front; 3.9 m a storey (a teaching block's), the ground storey 4.5 m; the sphere is not level, so its angles are used only as parts of a storey (rows of rails 0.131 to 0.152 of the distance apart) |
| Flat roof; parapet's top | 16.9; 17.4 | the storeys above; the top row's hoods about 0.8 m under the front's top edge (panorama 40). The angle read with the fitted distance gives 19.5 m, uncertain by about 2 m |
| Tower on the east stub | 23.0 | panorama 40: 1.31 times the front's height over the camera at its nearest corner (22.3 m), raised to 23 m as the model seen from the fitted place showed its top 1.5 degrees low |
| Portal | glass to 6.45, dark lintel to 7.3, band to 9.35, cornice to 9.75 | panorama 40: in parts of a storey; the cornice just under the second floor's sills |
| Walls' foot (FOOT) | -3.5 | `pack.py ground` at the anchor (21.5, -17.0) |

Panorama 40's place, fitted to the front (the front's horizontal lines level at bearing 312, its east end at 335, the
portal 299 to 331, the tower's lit east face 341 to 348, the rows of rails 3.9 m apart), is (39.6, 32.9), 25 m from the
front and 18 m south of where it is recorded (41.2, 14.6).

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the cores of grey brick of the main block (a ring round the court, the outline less the tower) and of the tower | the outline; panorama 40 |
| roof | `parts/body.js` | flat grey roofs inside pale copings on the parapets and round the tower's top | panorama 40 (the edges); no reference shows a roof from above |
| walls | `parts/walls.js` | grey brick; in the upper storeys windows in pairs (2.0 m openings, 0.8 m between the two, pairs 6.8 m apart), each with a red panel on its outer side, white rails and a dark hood; in the ground storey windows in pale stone surrounds under a hood; the tower's south face with a column of stair windows | panorama 40 (the front, the tower's south and east faces); every other face by the same rule |
| entrance | `parts/entrance.js` | the portal of pale grey stone (14.5 m wide, 1.5 m proud): two piers on plinths with inner pilasters, a dark lintel, the band (its name not drawn), a cornice; a glazed wall in dark frames; a landing and seven steps between low cheeks | panorama 40 |
