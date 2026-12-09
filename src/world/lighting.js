export function createLighting(THREE, scene) {
  const hemisphere = new THREE.HemisphereLight('#dceeff', '#526044', 2.1);
  scene.add(hemisphere);
  const sun = new THREE.DirectionalLight('#fff1d6', 2.5);
  sun.position.set(35, 55, 25);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -70;
  sun.shadow.camera.right = 70;
  sun.shadow.camera.top = 70;
  sun.shadow.camera.bottom = -70;
  scene.add(sun);
}
