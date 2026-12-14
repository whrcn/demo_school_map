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
numbers are estimated. Nothing is drawn outside the rectangle but the eaves and the entrance's platform and steps.

**What 197 and 198 say about the plan.** 198 (and 063, once 198 is read beside it) shows the top floor's north
face only three bays wide between red columns, two lights, four lights and two lights, about 12 m by the lights'
width, with its 歇山 ridge along the face, so it is less deep than it is wide; 198 and 063 show the lower eave's
corner and the middle block's corner column a metre or two beyond the top floor's corner. That makes a middle
block nearer 14 to 16 m than 22 m wide, under a top floor of about 12 by under 12 m. It is read through
perspective, not seen square, and the top floor's depth and how its roofs meet the wings' are not seen at all, so
the plan and the top floor are left as they were: the top floor keeps the middle block's 22 m with a bay of three
lights more at each end than 198 shows. Nothing in 197 or 198 bears on the cross's south arm.

## Heights (all estimated; metres above the ground at the door)
No photo sphere shows the building. The heights are the storey count (the university's pages: three storeys in the
middle, two at the sides; 063, 066 and 197 show them) with storey heights of the kind, proportioned by scale on 066
from its ground windows (taken as 1.0 m wide). 197 set the plinth's height, the floor at the door and the
entrance's heights against the band and the upper sill beside them.

| What | Height | Read from |
| --- | --- | --- |
| walls' foot (`FOOT`) | -3.6 | `pack.py ground` at the door: the ground falls 2.7 m to the south corners |
| the platform at the door, the floor | 0.45, 0.6 | 197: three risers of about 0.15 m, then the door's sill |
| plinth's top | 1.8 | 197 and 066: the pale stone a little more than half as tall as the brick over it to the band |
| ground windows | 1.85 to 3.75 | 066: upright, about twice as tall as wide, from the plinth to just under the band |
| the door, the side openings | 0.6 to 3.9, 1.8 to 3.9 | 197: their heads level, under the frieze; the side openings over a dado as high as the plinth |
| the door surround's frieze, cornice | 3.9 to 4.75, 4.75 to 5.1 | 197: the frieze level with the band beside it |
| the canopy | 5.0 to 5.6 (ornaments to 6.0) | 197: its ridge at the upper windows' sill |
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
| layout | `parts/layout.js` | where the windows and the red columns stand on each wall; the middle block's bays of three, two, four, two and three lights, the door under the four | 066 (the wings' north faces), 197 and 198 (the middle block's bays round the door and on the top floor); the rest by the same rule |
| walls | `parts/walls.js` | grey brick, pale plinth, band and cornice, red columns, painted beam and brackets, glass; the door's opening | 066, 063, 197, the web (grey brick) |
| windows | `parts/windows.js` | red frames: ground windows of two lights, upper windows of two to four lights with a lattice band | 066, 063, 197, 198 |
| roof | `parts/roof.js` | the wings' 歇山 roofs, the middle block's lower eave and its 歇山 top roof, red gables | 063, 066, the web (单檐 and 重檐歇山, grey round tiles) |
| ridges | `parts/ridges.js` | ridge bands, hips, gable edges, ornaments as plain blocks | 063, 065, 067 |
| entrance | `parts/entrance.js` | a pale stone surround (piers, narrow dark lattice openings, a frieze with a plain panel for the name, a cornice), dark double doors with a lattice and a lattice panel over them, a small tiled canopy with turned-up ends and two ornaments (plain blocks), a platform with two plain pedestals, two steps between sloping cheeks | 197 (square on); the web (a marble door surround). The lions, the lettering, the plaques and the lamps are not drawn |
| shapes | `parts/shapes.js` | a face turned a given way, a solid of eight corners | copied from `../west-building` |
