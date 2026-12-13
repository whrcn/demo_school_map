# Landmark: Shaw Building (逸夫楼), Xianlin campus, drawn from code

## In brief
- An L of two five-storey wings (OpenStreetMap's outline, WAY-187964910): a dark grey brick body of three
  storeys, its piers and panels weaving from row to row, on a base of two storeys that is brick, glass behind
  grey fins, or a red brick podium with a long strip of red louvres.
- The main entrance is in the middle of the recess on the east face: five steps, a brick pier, glass doors and a
  glass canopy. `door` is the foot of its steps.
- Every height is estimated from Street View photo spheres (`parts/common.js`, `docs/CONTRACT.md`); nothing is
  measured. The court's faces, the south end and the roof, seen only in part or not at all, are drawn by rule.
- Parts: `core`, `body`, `brickBase`, `recesses`, `podium`, `entrance` (`model.js`). About 44,300 triangles,
  10 draw calls.
