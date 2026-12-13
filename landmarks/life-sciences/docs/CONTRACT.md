# Engineering contract (read before writing code)

School of Life Sciences (生命科学学院), Xianlin campus (`RELATION-9602131`, `RELATION-9602130`, `WAY-188139262`, `WAY-188139266` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -344.1 east, 137 north of the campus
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
Above the ground at the door (y = 0, the foot of the steps before A's south entrance):

| what | height | read from |
| --- | --- | --- |
| ground floor (A, B, C, D) | 0.9 m | panorama 66: about 1 m of steps before A's south entrance |
| A and B: five storeys | floors at 0.9, 5.6, 10.0, 14.4, 18.8 m | storeys counted in panoramas 86 and 66; 4.4 m a storey for laboratories |
| A and B: roof slab, parapet top | 23.2 m, 24.6 m | panorama 86 (fitted 25 m west of its record, heading 11° off): corners' tops 25 to 28 m over the road at 23 to 30 m; panorama 66 (fitted 16 m east, heading 17° off): A's south-east corner at +33.6° |
| C: four storeys, roof, parapet top | 18.8 m, 19.9 m | panorama 86: C's parapet about 5 m under B's; panorama 66: four rows of windows on C's south face |
| C's portal: beam, top beam | 13.4 m, 21.0 m | panorama 86's close view: the beam two storeys over the landing, the top beam over the red parapet |
| D: two storeys, parapet top | 10.9 m | not seen: the map's 6.5 m block (a rule of thumb) read as two storeys |
| `FOOT` | -6.5 m | `pack.py ground`: the map's ground is 5.9 m under the door's at A's west corner |

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| `body` | `parts/blocks.js` | the four cores: A and B (grey) and D moved in 1.0 m behind their outlines, C (red brick) 0.35 m; C's core reaches into A and B where the outlines meet; A's south entrance and C's main entrance notched in | OpenStreetMap's outlines; panoramas 86 and 66 |
| `roof` | `parts/blocks.js` | flat grey roofs behind the parapets | not seen: plain |
| `faces` | `parts/grey.js` | A, B and D: a slab at each floor out to the outline, square fins a bay of 3.1 m, a deep window in each bay with mullion and transom, a parapet band; a plain tiled panel 12 m wide at one corner of each outer face of A and B (at the start of each face going anticlockwise on A, at the end on B); A's south entrance: the ground storey glazed 3.2 m back behind square piers; the courts and D by the same rule, plainer | panorama 86 (B's west and south faces, A's west and north faces), panorama 66 (A's south and east faces); courts and D not seen |
| `red` | `parts/red.js` | C's red brick walls: a window a bay of 2.9 m in each storey, white frames with mullion and transom, pale sills, a pale coping | panorama 86 (west face), panorama 66 (south face); the east and north faces not seen |
| `portal` | `parts/portal.js` | C's main entrance: four pale grey piers to a beam two storeys over the landing (the outer two on to a top beam over the parapet), the wall behind set back 1.4 m with glass doors, a dark panel and tall side windows, pale glazing over the beam | panorama 86's close view |

Left out, as they are outside the outlines: the grand stair and forecourt before C's main entrance, and the steps
before A's south entrance. The school's name on C's portal and on the panels is left out (no words).
