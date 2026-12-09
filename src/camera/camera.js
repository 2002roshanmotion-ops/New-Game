export function createGameCamera(THREE) {
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(8, 9, 12);
  return camera;
}
