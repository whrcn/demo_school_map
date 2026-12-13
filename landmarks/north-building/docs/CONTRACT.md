# Engineering contract (read before writing code)

North Building (北大楼), Gulou campus (`WAY-88778620` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16736.5 east, -6723.9 north of the campus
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

## The outline
OpenStreetMap's outline `WAY-88778620` is coarse: a plain rectangle, 61.8 by 22.5 m, turned 8.2 degrees. The
photographs show a long body with a square tower standing out of the middle of its south front. Both are drawn
inside the rectangle: the tower's south face on the outline's south side, the body's south wall 3.2 m behind it,
the other three walls on the outline. The eaves and the entrance steps (7.8 m) stand past it.

## Heights (all estimated; `parts/common.js` gives each with what it was read from)
y = 0 is the ground at the foot of the entrance steps, before the tower's door: the config's `door`, (2.7, 18.8).

| What | y (m) | From |
| --- | --- | --- |
| Foot of the walls (`FOOT`) | -3.0 | `pack.py ground` at the door: the map's ground under the corners is +1.6, -0.1, -2.2, +0.4 m against it |
| Stone base, pale band | 0 to 2.35; 2.32 to 2.82 | Commons 178 (the band, with the year 1919 on it, over a basement window); heights estimated |
| Main floor, the door's sill | 3.0 | panorama 91: the sill about 3 to 4 m over the lawn's edge; twenty risers of 0.15 m |
| Upper floor | 7.2 | storeys of 4.2 m: two over a basement, counted in Commons 189 |
| Body's wall top, eaves' edge | 11.6, 11.15 | panorama 91 (eaves 19.5 degrees up, about 42 m); Commons 31, 54, 137, 189: the body's eaves about 0.45 to 0.5 of the tower's |
| Body's ridge | 18.35 (ridge top 19.05) | rise 7.2 m: between panorama 91 (9.6 m) and Commons 54 and 189 beside renders (less) |
| Tower's wall top, its eaves' edge | 24.1, 23.8 | five storeys of about 4.2 m over the main floor; panorama 91, eaves' underside 38.3 degrees up at about 37 m |
| Tower's top storey | 19.8 to 24.1 | Commons 124, 137, 189: three windows, a pale panel under them; it stands 0.25 m out on a corbel (estimated) |
| Tower's crossed roof: gables' head, finial | 27.9, 29.0 | Commons 124, 175, 189: low gables about 0.55 of the tower's width |

Panorama 91's recorded place, (20.7, 18.4), is close to the south-east corner, but its picture shows the tower to the
north-north-west across the lawn, about 37 to 42 m away: the distances above are those fitted to its bearings by the
first round, not the recorded place. Panorama 50 is empty (sky only). Panorama 1 was not used.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the long block: stone base with basement windows, pale band, two storeys of grey brick with one window a 2.5 m bay, red frames, pale sills and lintels; glass and a dark core behind | Commons 189 (south front), 125 and 127 (north face, at a slant), 178 (base and band); the ends and the north face by the south front's rule |
| roof | `parts/roof.js` | hip-and-gable roof of dark grey round tiles, turned-up corners, red rafters' ends under the eaves, red gables 4.7 m in from the ends, plain ridge with plain end blocks | Commons 31, 54, 125, 137, 189, panorama 91; the gables' colour and size estimated |
| tower | `parts/tower.js` | the square tower: grey brick on the stone base, the door with pale posts, one window a storey on the south face, a window in the fourth storey of each side, the corbelled top storey with three windows, pale lintel band and panel on brackets on every face | Commons 54, 124, 137, 175, 189; panorama 91 |
| towerRoof | `parts/towerRoof.js` | a skirt of tiles with strongly turned-up corners, on it two crossed ridges with a gable to each side, ochre lattice gables, the red star on the south gable | Commons 124, 172, 175, 189 |
| entrance | `parts/entrance.js` | the landing and twenty steps down from the door, the door's pale posts | Commons 124, panorama 91; the count of risers estimated |

Ivy covers most walls in most photographs: it is not drawn; the brick under it is. Not drawn: the carvings of the
ridge's ends, the openwork of the ridge, the tower's carved panel, the year on the band, lamps, trees, air conditioners.
