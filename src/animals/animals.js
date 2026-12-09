import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function createAnimals(THREE, scene) {
  const modelUrl = new URL('../../assets/animals/Cat1.glb', import.meta.url).href;

  loader.load(
    modelUrl,
    (gltf) => {
      const template = gltf.scene;

      // Normalize the model once so every copy has a predictable size.
      const originalBounds = new THREE.Box3().setFromObject(template);
      const originalSize = originalBounds.getSize(new THREE.Vector3());
      if (originalSize.y > 0) {
        template.scale.setScalar(1.2 / originalSize.y);
      }

      // Place ten cats in two rows beside the road, around the player start.
      const bounds = new THREE.Box3().setFromObject(template);
      const center = bounds.getCenter(new THREE.Vector3());
      const columns = [-3.5, 3.5];
      const rows = [0, 4, 8, 12, 16];
      let count = 0;

      for (const x of columns) {
        for (const z of rows) {
          const cat = template.clone(true);
          cat.name = `Cat${++count}`;
          cat.position.set(x - center.x, -bounds.min.y, z - center.z);

          cat.traverse((node) => {
            if (node.isMesh) {
              node.castShadow = true;
              node.receiveShadow = true;
            }
          });

          scene.add(cat);
        }
      }

      console.info('Loaded 10 Cat1.glb models.');
    },
    (progress) => {
      if (progress.total) {
        console.info(`Loading cats: ${Math.round(progress.loaded / progress.total * 100)}%`);
      }
    },
    (error) => console.error('Cat model failed to load:', error)
  );
}
