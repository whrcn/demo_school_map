# Engineering contract (read before writing code)

School of Social and Behavioral Sciences (社会学院), Xianlin campus (`WAY-187956617`, `WAY-1389329107`, `WAY-1389329108` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 155.6 east, 50.8 north of the campus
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

## Heights (metres over the ground at the door; all estimated)
The door is not at the entrance: see `FOOT` in `parts/common.js` and the config's door note. In the viewer y = 0 is
the level of the square before the west front.

| What | Height | Read from |
| --- | --- | --- |
| Ground floor | 0.6 | panorama 60: the portal's foot about 1 m over the square, three steps |
| A (west and south wings): four storeys | floors 0.6, 4.6, 8.6, 12.6; eaves' soffit 15.8; fascia's top 16.5 | storeys counted in panoramas 60 and 84; 4.0 m a storey; panorama 60 (fitted to 29.2 m) reads the soffit at 15.4 and the fascia's top at 16.1 over the portal's foot, panorama 84 the top storey's foot at 13.1 on A's north tip |
| C (the bent wing): three storeys | floors 0.6, 4.6, 8.6; soffit 11.8; top 12.5 | panorama 84, close: the storey 0.275 of the distance to the face, which with 4.0 m storeys puts the panorama 14.5 m from it |
| B (the low block in C's V): two storeys | soffit 8.3; top 9.0 | nothing shows it; the map's block is 6.5 m |
| A's west portal | top 10.85; opening 0.6 to 8.0 | panorama 60: 10.2 m and 7.4 m over its foot |
| C's open corner | 0.6 to 4.1, 2.6 m deep | panorama 84 |
| Plant room on A | 3.6 over the roof | panorama 60: its top just over the fascia |
| `FOOT` | -9.5 | `pack.py ground` at the moved door |

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the three blocks' cores of grey brick; C's ground storey cut back at its west corner | the outlines; panorama 84 |
| roof | `parts/body.js` | flat roofs on slabs standing 1.4 m out as the eaves, pale grey; a plant room on A | panoramas 60 and 84 (the eaves); panorama 60 (the plant room's top); no reference shows a roof from above |
| walls | `parts/walls.js` | grey brick to the top storey's sills, a pale band, red brick between the top storey's windows; windows in bays (A 3.5 m, C and B 3.35 m), each in a grey surround with a louvred panel under the glass and a dark head over it; narrow windows in one or two columns on the end faces | panorama 60 (A's west front), panorama 84 (C's north-west face, A's north tip); the other faces by the same rule |
| entrance | `parts/entrance.js` | A's west portal of pale grey stone with its framed, glazed opening and three steps; C's open corner with its pier, glass doors and band | panorama 60; panorama 84 |

Not drawn: the covered bridge between A's north tip and C's west corner (panorama 84), which OpenStreetMap has no
outline for; the school's name over the portal; the lanterns.
