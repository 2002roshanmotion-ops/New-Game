import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function createAnimals(THREE, scene) {
  loader.load(
    './assets/animals/Cat1.glb',
    (gltf) => {
      const cat = gltf.scene;
      cat.name = 'Cat1';

      // Normalize the model so it appears at a sensible character size.
      const bounds = new THREE.Box3().setFromObject(cat);
      const size = bounds.getSize(new THREE.Vector3());
      const targetHeight = 1.2;
      if (size.y > 0) {
        cat.scale.setScalar(targetHeight / size.y);
      }

      const scaledBounds = new THREE.Box3().setFromObject(cat);
      const center = scaledBounds.getCenter(new THREE.Vector3());
      cat.position.set(8 - center.x, -scaledBounds.min.y, -8 - center.z);

      cat.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });

      scene.add(cat);
    },
    undefined,
    (error) => console.error('Cat model failed to load:', error)
  );
}
