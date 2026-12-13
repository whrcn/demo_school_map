# Engineering contract (read before writing code)

University History Museum (校史博物馆), Gulou campus (`WAY-88778616` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16700.9 east, -6984.4 north of the campus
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

## This building
University History Museum (校史博物馆), the old library of the University of Nanking (金陵大学图书馆; Yang Tingbao,
1936-37), OpenStreetMap `WAY-88778616`. The building's own frame (`parts/common.js`): s along the north front from
its west end (52.58 m), d into the building from it (20.99 m deep).

**The outline is coarse.** The university's pages say the plan is a cross; OpenStreetMap has one rectangle. The
cross is drawn inside it: a middle block 22 m wide over the whole depth, and two wings standing back 3 m from the
north and south sides (063: the middle block's lower eave turns its corner in front of the west wing's roof). Both
numbers are estimated. Nothing is drawn outside the rectangle but the eaves and the entrance's steps.

## Heights (all estimated; metres above the ground at the door)
No photo sphere shows the building. The heights are the storey count (the university's pages: three storeys in the
middle, two at the sides; 063 and 066 show them) with storey heights of the kind, proportioned by scale on 066
from its ground windows (taken as 1.0 m wide).

| What | Height | Read from |
| --- | --- | --- |
| walls' foot (`FOOT`) | -3.6 | `pack.py ground` at the door: the ground falls 2.7 m to the south corners |
| plinth's top, ground floor | 1.0 | 066: the pale plinth about a ground window's width tall |
| ground windows | 1.4 to 3.4 | 066: upright, about twice as tall as wide |
| band and cornice between the floors | 3.95 to 4.95 | 066 |
| upper windows | 5.55 to 8.15 | 066 |
| painted beam | 8.3 to 8.95 | 066 |
| wings' eave, middle block's lower eave | 9.45 | 066; a storey about 4 m |
| wings' ridge | 13.5 | 063: lower than the middle block's top eave |
| middle block's top floor windows | 10.95 to 12.75 | 063 |
| middle block's top eave | 13.95 | 063; a storey about 4.4 m over the lower eave |
| middle block's ridge | 19.4 (ornaments to 20.9) | 063: the roof about as tall as the top floor and a third |

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| sizes | `parts/common.js` | the frame, the cross, every height and rhythm | 063, 066, the web |
| layout | `parts/layout.js` | where the windows and the red columns stand on each wall | 066 (the wings' north faces), 063 (the middle block); the rest by the same rule |
| walls | `parts/walls.js` | grey brick, pale plinth, band and cornice, red columns, painted beam and brackets, glass | 066, 063, the web (grey brick) |
| windows | `parts/windows.js` | red frames: ground windows of two lights, upper windows of three lights with a lattice band | 066, 063 |
| roof | `parts/roof.js` | the wings' 歇山 roofs, the middle block's lower eave and its 歇山 top roof, red gables | 063, 066, the web (单檐 and 重檐歇山, grey round tiles) |
| ridges | `parts/ridges.js` | ridge bands, hips, gable edges, ornaments as plain blocks | 063, 065, 067 |
| entrance | `parts/entrance.js` | a pale stone door surround, a red double door, steps | the web (a marble door surround in the middle of the north front); its form is not seen |
| shapes | `parts/shapes.js` | a face turned a given way, a solid of eight corners | copied from `../west-building` |
