// The ground round the library, for the viewer only: a flat paved plaza at the level of the grand steps' foot.
// The real ground is not measured (no LiDAR for Nanjing); on the site the model stands on the map's own ground.
import * as THREE from "three";

export function landscape(scene, { shadows = true } = {}) {
  const g = new THREE.PlaneGeometry(4000, 4000);
  g.rotateX(-Math.PI / 2);
  g.translate(0, -0.03, 0);
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x77756f, roughness: 0.95 }));
  mesh.receiveShadow = shadows;
  mesh.name = "ground";
  // a low wall in the haze's colour far away, where the plane ends before the horizon
  const far = new THREE.Mesh(new THREE.CylinderGeometry(1990, 1990, 90, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xb4c4d8, side: THREE.BackSide, fog: false }));
  far.name = "horizon";
  const group = new THREE.Group(); group.name = "landscape"; group.add(mesh, far);
  scene.add(group);
  return group;
}
