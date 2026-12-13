# Engineering contract (read before writing code)

Shaw Hall (逸夫馆), Gulou campus (`WAY-187702742`, `WAY-88779110`, `WAY-187702745` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -17070 east, -6832.4 north of the campus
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

## Which outline is which
The map names three outlines, 逸夫馆Ⅰ区 (A), Ⅱ区 (B) and Ⅲ区 (C). Fixed by the outlines' shapes and places against the
photographs:
- **B is the tower.** Its east end steps: 16.1 m standing forward and 8.0 m set back 7.6 m. Commons 210, taken from
  the sports field east of the unit (OpenStreetMap's pitch at x 94 to 186), shows the end so: the broad blank name wall
  and, on its left (south), a narrower set-back part with a column of windows at its edge, 281 px and 125 px wide
  (2.2 to 1; the outline 2.0 to 1). 201 and 202, from the south-east, show the same step from the other side: the long
  south face, the set-back wall, the one bay facing south in the step, the name wall. At dusk (208 to 210, about
  16:50 to 17:00 in February) the sun is in the west-south-west and the name wall is in shade: it faces east.
- **C holds the entrance block and the hall.** A camera about (44, -46), looking west, puts C's east face (x 16.8,
  21.2 m) where 205 shows the entrance block (image x 190 to 800 of 1000), B's north face on the left as 205 shows the
  tower's bays, and C's north block, which juts 9 m further east, on the right, where 204 and 205 show the hall's
  blank faceted walls.
- **A is the low block** at the tower's south-west foot: 201 and 202 show a low blank block in front of the south face's
  west part.

## Heights (all estimated; `parts/common.js`)
No photo sphere stands within 250 m, so no height is read from an angle at a known distance. Storeys are counted on the
tower's south face and the east end's window columns (201, 202): eleven to the main roof, the ground storey open at
the east end. Storey heights are assumed for a teaching building (the plaque, 207, names it 教学馆, 1987): 3.6 m, the
ground storey 4.5 m. 210, with the name wall taken as the outline's 16.1 m, puts the rows about 3.4 m apart (a little
more, as that wall is seen at a slant). The entrance block is read by scale in 205 with its front taken as 21.2 m.

| what | y (m) | from |
| --- | --- | --- |
| walls' foot (`FOOT`) | -7.0 | `pack.py ground` at the door: the map's ground under C's west wing is 6.2 m lower |
| tower: ground storey | 0 to 4.5 | assumed; 201, 202: open at the east end under a deep band |
| tower: main roof / parapet | 40.5 / 42.0 | eleven storeys; 210: the set-back part's top a storey over its top row's middle |
| name block: open frame / top | 44.0 to 45.9 / 48.3 | 210: its top 1.75 storeys over the main parapet, the openings 1.2 to 0.68 storeys under it |
| name block: deck inside | 43.5 | assumed: through the openings only rails and sky |
| entrance block: porch floor / opening / windows / top | 0.6 / 3.9 / 5.8 to 7.7 / 10.0 | 205, by scale |
| low wings | 10.0 | as the entrance block (not seen) |
| hall: walls' top | 9.0 at the east wall to 13.5 at the west | 205: about 9 m at its south-east corner, climbing away (204); the slope assumed |
| low south block (A) | 6.0 | 202: about a sixth of the tower's height |

## Plan
B and A are drawn on their outlines. C is cut into the hall (its north block, x -5.3 to 25.7, `parts/hall.js`) and the
low part (the rest). OpenStreetMap's hall is a plain rectangle, but 204 and 205 show its south-east corner cut and its
walls in facets: the corner is cut 3 m inside the outline and the rest kept (coarse outline). The name block is the
tower's north-east 16.0 by 16.1 m (the east face's whole width; along the north face 208 shows about as much).

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| tower | `parts/tower.js` | the long faces' piers and bays (two windows a storey behind a band at each floor), the set-back east wall with its window column, the bay in the step, the deep band over the open foot at the east end, the blank west face with a window column, the roof | 201, 202 (south and east); 205, 206, 208, 209 (north); the west face by rule |
| crown | `parts/crown.js` | the name wall, blank from the foot; over the main roof the name block's open frame, two openings a side, and the deck inside | 201, 202, 206, 208, 209, 210; the frame's west side by rule, the deck assumed |
| wings | `parts/wings.js` | C's low part: walls with groups of four windows in both storeys, the flat roof | the rule of the entrance block's upper storey (205); not seen |
| entrance | `parts/entrance.js` | the entrance block's east front: three window groups over a plain band, the porch on two piers with glazing at its back, four steps | 204, 205 |
| hall | `parts/hall.js` | blank walls, the cut south-east corner, a roof sloping up to the west | 204, 205 (south-east corner); the rest assumed |
| annex | `parts/annex.js` | A: blank walls with a parapet, a row of low windows by rule, the flat roof | 201, 202 (north-east corner only) |

Materials: `paint` (the pale walls), `glass`, `screenBlack` (window frames), `void` (the open foot at the tower's east
end), `roofGrey` (flat roofs, the hall's roof), `claddingPale` (the porch floor and the steps). Six draw calls,
22,757 triangles.
