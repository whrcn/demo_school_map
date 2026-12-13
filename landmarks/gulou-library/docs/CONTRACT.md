# Engineering contract (read before writing code)

University Library (图书馆), Gulou campus (`WAY-88778617` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16719.4 east, -7015.8 north of the campus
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

## Heights (all estimated: `parts/common.js`)
Read in storeys from Commons photograph 193, which shows the west front; each storey given a usual library
storey. Four floors of the outline (4,005 m²) make 16,020 m², the 16,000 m² the university gives for the
building begun in 1979 (zh.wikipedia, 南京大学图书馆), so every block is drawn four storeys high.

| What | y (m) | From |
| --- | --- | --- |
| Foot of the entrance steps (the model's y = 0) | 0 | the frame |
| Ground floor, top of the steps | 0.9 | 193: six risers |
| Second floor (entrance storey 5.0 m) | 5.9 | 193: 1.15 storeys at its own scale |
| Third, fourth floor | 10.1, 14.3 | 4.2 m a storey; 193 counts them |
| Roof slab | 18.5 | the fourth storey's top |
| Parapet top | 21.2 | 193: a plain band 2.9 m over the top row's heads |
| Walls' foot `FOOT` | -2.6 | `pack.py ground`: 0.5 m under the map's ground at the steps |

The map stands y = 0 on its ground at the anchor (-15, 0), not at the steps: the map's ground (SRTM) rises
4.2 m across the outline, and this point leaves the front 2.1 m over the map's ground and the east block's foot
covered by at most 2.2 m (`config/gulou-library.json`, `door`).

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the body inside the walls; grey plinth; pale sill band and floor bands; tall plain parapet with its coping; flat roof slab | 193 (west front); the roof is seen by nothing, drawn plain |
| walls | `parts/walls.js` | pale piers on the outline; bays of 4.0 m: a deep grey panel, a pier, two white louvred windows with a fin between; plain end piers; the plain stretch facing 校史博物馆 | 193 for the west front, by the same rule on every other side; 066 for the plain stretch |
| entrance | `parts/entrance.js` | four bays of glazed wall in the entrance storey; the glazed porch; the thick canopy and its darker underside; landing and six steps | 193 |

The entrance's place along the west side (its middle) is from the library's own page (lib.nju.edu.cn, 鼓楼馆:
the hall between a north and a south area) and 193 (the tower 蒙民伟楼 seen right behind the roof). The gold
letters 图书馆 over the canopy, the trees, lamps and bicycles are not drawn.
