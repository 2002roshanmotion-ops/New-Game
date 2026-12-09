import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function loadShopModel(scene, url, position = { x: 0, y: 0, z: 0 }, onLoaded = () => {}) {
  loader.load(url, gltf => {
    const model = gltf.scene;
    model.position.set(position.x, position.y, position.z);
    model.traverse(node => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    scene.add(model);
    onLoaded(model);
  }, undefined, error => console.error('Shop model failed to load:', url, error));
}
