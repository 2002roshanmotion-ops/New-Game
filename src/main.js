import * as THREE from 'three';
import { createWorld } from './world/world.js';
import { createGameCamera } from './camera/camera.js';
import { createPlayer } from './player/player.js';
import { createLighting } from './world/lighting.js';
import { createMenu } from './ui/menu.js';

const root = document.querySelector('#game-root');
const status = document.querySelector('#status');

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#9cc9e8');
scene.fog = new THREE.Fog('#9cc9e8', 55, 180);

const camera = createGameCamera(THREE);
const world = createWorld(THREE, scene);
createLighting(THREE, scene);
const player = createPlayer(THREE, scene);
createMenu({ status });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  player.update(delta);
  world.update(delta, clock.elapsedTime);
  camera.position.lerp(
    new THREE.Vector3(player.position.x + 8, player.position.y + 8, player.position.z + 11),
    1 - Math.pow(0.001, delta)
  );
  camera.lookAt(player.position.x, player.position.y + 1, player.position.z);
  renderer.render(scene, camera);
}
status.textContent = 'World ready';
animate();
