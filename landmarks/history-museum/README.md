# Landmark: University History Museum (校史博物馆), Gulou campus, drawn from code

## In brief
- The old library of the University of Nanking (金陵大学图书馆, Yang Tingbao, 1936-37), now the university's
  history museum, south of 北大楼 on the campus axis. OpenStreetMap's outline `WAY-88778616` is one rectangle,
  52.6 by 21.0 m; the cross plan the university's pages give is drawn inside it.
- A middle block of three storeys under a 重檐歇山 roof (a lower eave round its top floor), two wings of two
  storeys under 歇山 roofs with red gables. Grey brick over a pale plinth, a pale band between the floors, red
  columns and wide red-framed windows above, a painted beam and brackets under deep eaves of dark round tiles.
- Every height is estimated: storeys counted, proportioned on Commons photographs 066 and 197. Commons 063, 066, 197
  and 198 show the building (its north side); the south side and the wing ends follow the north side's rule.
- The main entrance, in the middle of the north front, is drawn from 197: a pale stone surround with narrow dark
  side openings, dark lattice doors, a small tiled canopy, a platform with the lions' pedestals (no lions) and two
  steps. 198 shows the top floor narrower than drawn (three bays): see `docs/CONTRACT.md`.
- Parts: `parts/walls.js`, `parts/windows.js`, `parts/roof.js`, `parts/ridges.js`, `parts/entrance.js`; window
  places in `parts/layout.js`, shared shapes in `parts/shapes.js` (copied from `../west-building`), sizes in
  `parts/common.js`. See `docs/ART_BIBLE.md` and `docs/CONTRACT.md`.
