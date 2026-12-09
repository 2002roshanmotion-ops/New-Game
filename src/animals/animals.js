import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function createAnimals(THREE, scene) {
  loader.load(
    new URL('../../assets/animals/Cat1.glb', import.meta.url).href,
    (gltf) => {
      const cat = gltf.scene;
      cat.name = 'Cat1';

      // Fit the imported model to a character-sized height.
      const originalBounds = new THREE.Box3().setFromObject(cat);
      const originalSize = originalBounds.getSize(new THREE.Vector3());
      if (originalSize.y > 0) {
        cat.scale.setScalar(1.2 / originalSize.y);
      }

      // Put the model beside the road, close to the starting player.
      const fittedBounds = new THREE.Box3().setFromObject(cat);
      const fittedCenter = fittedBounds.getCenter(new THREE.Vector3());
      cat.position.set(3 - fittedCenter.x, -fittedBounds.min.y, 4 - fittedCenter.z);

      cat.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });

      scene.add(cat);
      console.info('Cat1.glb loaded and added to the scene.');
    },
    (progress) => {
      if (progress.total) {
        console.info(`Loading cat: ${Math.round(progress.loaded / progress.total * 100)}%`);
      }
    },
    (error) => console.error('Cat model failed to load:', error)
  );
}
