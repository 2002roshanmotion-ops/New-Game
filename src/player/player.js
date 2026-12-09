import { createPlayerControls } from './controls.js';

export function createPlayer(THREE, scene) {
  const geometry = new THREE.CapsuleGeometry(0.45, 1, 5, 10);
  const material = new THREE.MeshStandardMaterial({ color: '#eaa4c5', roughness: 0.65 });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(0, 1.35, 8);
  mesh.castShadow = true;
  mesh.name = 'PlayerPlaceholder';
  scene.add(mesh);

  const controls = createPlayerControls();
  return {
    mesh,
    get position() { return mesh.position; },
    update(delta) {
      const input = controls.getDirection();
      mesh.position.x += input.x * 7 * delta;
      mesh.position.z += input.z * 7 * delta;
    }
  };
}
