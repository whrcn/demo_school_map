# Engineering contract (read before writing code)

Shaw Building (逸夫楼), Xianlin campus (`WAY-187964910` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 167.6 east, -756.1 north of the campus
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

## The heights (all estimated; `parts/common.js` says what each was read from)
Pano 57 stands before the entrance on the east face, about 17 m from the wall; pano 11 sees the north face from
its west end, pano 24 the north-east corner. The scale of a picture is the outline's: the north face is 64.7 m
long and has 15 windows in its top row, so a bay is 4.3 m.

What | Height (m above the door's ground) | Read from
--- | --- | ---
`FOOT`, the walls' foot | -1.0 | `pack.py ground` at the door: the map's ground is 0.1 m below to 1.0 m above it
`GROUND_FLOOR`, the floor at the top of the steps | 0.75 | pano 57: five steps, 2.4° below the eye at 20 m
`STOREY` | 3.75 | pano 57: the heads of the body's three rows of windows at 29.2°, 37.3° and 44.8° from 17.2 m
the band at the first floor, in the recesses | 3.85 to 4.6 | pano 57: 6.2° and 8.2° at 20.8 m
`PODIUM_TOP`, the red podium's parapet | 5.4 | pano 57: 11.8° at 18.2 m
`SOFFIT`, the brick body's underside | 7.4 | pano 57: 18.5° at 17.2 m
`CEILING` of the recesses | 7.65 | pano 57: 16.7° at 20.1 m
`ROOF`, behind the parapet | 19.5 | five storeys over the ground floor
`TOP`, the parapet | 20.3 | pano 57: 20.1 m; pano 11: 19.2 m; pano 24: 21.2 m (about 2 m either way)

The outline is not coarse: it is the L of two wings 13.5 m deep that every picture shows.

## What is drawn, and from what

Part | File | What | Source
--- | --- | --- | ---
`core` | `parts/core.js` | the body's inside behind its glass, the flat roof, the glass wall of the base behind the recesses | the outline; the roof is not seen and is drawn plain
`body` | `parts/body.js` | the three upper storeys in dark grey brick on every wall: a wide window and a slit in each bay, piers and panels standing proud and weaving from row to row, red undersides at the window heads, the band of blocks at the body's foot | pano 57 (east face), panos 11 and 24 (north face, west end); the court's faces and the south end by the same rule (pano 23 sees them above the trees)
`brickBase` | `parts/base.js` | the ground and first storeys where the base is brick: windows in two rows under the body's, red heads, the return walls where a recess begins | pano 57 (south of the entrance), pano 11 (the north face's west end); the court's faces and the south end drawn so by rule
`recesses` | `parts/base.js` | the recesses two storeys high under the body: upright grey fins before the glass, the band at the first floor, the floor | pano 57 (the entrance), pano 11 (the north face)
`podium` | `parts/base.js` | the red brick podium of one storey in the recess, with one long strip of red louvres before dark glass along each stretch | pano 57 and its cut along the east face, pano 24 (the north-east corner), pano 11 (far along the north face)
`entrance` | `parts/entrance.js` | five steps, the brick pier in the middle, two pairs of glass doors, the glass canopy hung on two rods | pano 57 (its cut of the door)
