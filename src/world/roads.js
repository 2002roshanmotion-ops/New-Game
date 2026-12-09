export function createRoads(THREE, scene) {
  const roadMaterial = new THREE.MeshStandardMaterial({ color: '#343941', roughness: 0.95 });
  const road = new THREE.Mesh(new THREE.BoxGeometry(12, 0.08, 110), roadMaterial);
  road.position.set(0, 0.04, -18);
  road.receiveShadow = true;
  road.name = 'MainRoad';
  scene.add(road);

  const lineMaterial = new THREE.MeshBasicMaterial({ color: '#f4e6a4' });
  for (let z = -68; z < 36; z += 7) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 3.2), lineMaterial);
    dash.position.set(0, 0.09, z);
    scene.add(dash);
  }
}
