export function createTerrain(THREE, scene) {
  const geometry = new THREE.PlaneGeometry(240, 240);
  const material = new THREE.MeshStandardMaterial({ color: '#638b62', roughness: 1 });
  const ground = new THREE.Mesh(geometry, material);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.name = 'WorldGround';
  scene.add(ground);
  return ground;
}
