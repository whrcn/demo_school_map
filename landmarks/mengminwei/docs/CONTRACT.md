# Engineering contract (read before writing code)

Mong Man Wai Building (蒙民伟楼), Gulou campus (`WAY-88778614` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16631 east, -7024.4 north of the campus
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

## Heights (all estimated; `parts/common.js`)
The only photo sphere near (50, 250 m away) shows trees and sky, so no height is read from an angle at a known
distance. The storeys and their heights are in words: the university's building office (jjc.nju.edu.cn, 2024: 27
storeys over the ground, two under it, no podium; the ground storey 4.5 m, storeys 2 to 4 3.9 m, the rest 3.6 m) and
its newspaper (xiaobao.nju.edu.cn, 2003: 113.6 m high; it says 28 storeys). The parts of the top are read by scale
in Commons 228, taken from about 280 m away: the north face's width (38.2 m) and the window rows (3.6 m apart) both
give about 0.146 m a pixel there.

| what | y (m) | from |
| --- | --- | --- |
| walls' foot (`FOOT`) | -2.5 | `pack.py ground` at the door: the map's ground under the outline is 1.5 m below to 1.1 m above the door's |
| storeys 1 to 27 | 0 to 99.0 | the building office's storey heights (4.5, 3 x 3.9, 23 x 3.6) |
| rows of windows | storeys 1 to 20 | 228 (from about the 7th storey up; the lower rows by rule) |
| tall glazed openings | 74.2 to 83.5 | 228: three storeys (21 to 23) |
| band of sloping glass | 83.5 to 86.6 | 228 |
| tops of the corner and middle blocks | 87.2 | 228: 86.4 to 87.9 m |
| cornice | 92.4 to 93.8 | 228 |
| crown (lattice screens) | 93.8 to 99.0 (94.6 to 98.2) | 228; the 26th and 27th storeys |
| eaves' slab | 99.0 to 99.8 | 228; the 27th storey's roof |
| roof's flat top | 110.8 | 228: the slope looks 8.6 m high from 280 m, looking up about 18 degrees |
| plant room's parapet | 113.6 | 228 (2.9 m over the roof) and the newspaper's height |

## Plan
The outline is a rectangle 38.2 by 31.9 m (turned 7.83 degrees from x) with a part 22.5 m wide standing 6.35 m out
of its south side's middle; everything is drawn in its own frame (`xz`, `box`, `fbox` in `common.js`). The building
office says there is no podium, so the tower fills the outline. Inside it, from 228's north face: a plain block 3.6
m wide at each corner, a strip of glass 4.25 m wide set back, a middle block 22.5 m wide (as wide as the south
part); over the blocks the glass shaft goes on up, 30.9 m wide in 228, so the glass strips stand back about 3.3 m.
The other faces are drawn by the same rule: the east and west middle blocks are then 16.2 m wide, and the south
middle block stands out to the outline's south part. How far the strips stand back is not seen (to about a metre).
The Science and Technology Hall (科技馆, the tower's first phase) stands 3 m off the north face; it is not drawn.

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| shaft | `parts/shaft.js` | the glass shaft from the foot to the cornice: the dark glass strips between the corner blocks and the middle blocks, a grey spandrel at each floor and grey mullions; over the blocks the 25th storey, glass between four pale piers a face; the cornice | 228 (north face); the other faces by rule |
| blocks | `parts/blocks.js` | the four middle blocks: a row of three windows a storey (small, wide, small) with white bars, a grey band under each row, the top three storeys' tall glazed openings, the band of sloping blue-green glass, small square windows high in the plain ends; the four plain corner blocks, banded alike | 228 (north face), 106 and 193 (west face's middle block); the east and south faces and the lower storeys by rule; no entrance |
| top | `parts/top.js` | the crown: pale piers and bays of dark glass behind white lattice screens with a diamond, open corner loggias with rails; the eaves' slab; the hipped roof to a flat top, two bands of glass panels across the north and south slopes; the plant room with a dark band of openings | 228 (north face); the other sides by rule |
