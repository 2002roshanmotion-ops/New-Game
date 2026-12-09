import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const loader = new GLTFLoader();

function makeFallbackCat(THREE, scene, x, z, index) {
  const cat = new THREE.Group();
  cat.name = `FallbackCat${index}`;

  const fur = new THREE.MeshStandardMaterial({ color: index % 2 ? '#d98b55' : '#f0c28b', roughness: 0.9 });
  const dark = new THREE.MeshStandardMaterial({ color: '#38251f', roughness: 0.8 });
  const pink = new THREE.MeshStandardMaterial({ color: '#e99aa9', roughness: 0.8 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 12), fur);
  body.scale.set(1.25, 0.78, 0.72);
  body.position.y = 0.48;
  cat.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), fur);
  head.position.set(0, 0.83, 0.36);
  cat.add(head);

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.32, 4), fur);
    ear.position.set(side * 0.21, 1.12, 0.37);
    ear.rotation.z = side * -0.18;
    cat.add(ear);

    const innerEar = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.18, 4), pink);
    innerEar.position.set(side * 0.21, 1.13, 0.405);
    innerEar.rotation.z = side * -0.18;
    cat.add(innerEar);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), dark);
    eye.position.set(side * 0.12, 0.87, 0.66);
    cat.add(eye);
  }

  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.75, 8), fur);
  tail.position.set(0, 0.78, -0.48);
  tail.rotation.x = Math.PI / 2.8;
  cat.add(tail);

  cat.position.set(x, 0, z);
  cat.traverse((part) => {
    if (part.isMesh) {
      part.castShadow = true;
      part.receiveShadow = true;
    }
  });
  scene.add(cat);
  return cat;
}

export function createAnimals(THREE, scene) {
  // Add visible placeholder cats immediately so the area is never empty while the GLB loads.
  const spots = [
    [-8, 2], [8, 2], [-8, 7], [8, 7], [-8, 12],
    [8, 12], [-8, 17], [8, 17], [-10, 22], [10, 22]
  ];
  const placeholders = spots.map(([x, z], i) => makeFallbackCat(THREE, scene, x, z, i + 1));

  const modelUrl = new URL('../../assets/animals/Cat1.glb', import.meta.url).href;
  console.info('Loading cat model from:', modelUrl);

  loader.load(
    modelUrl,
    (gltf) => {
      const source = gltf.scene;
      const bounds = new THREE.Box3().setFromObject(source);
      const size = bounds.getSize(new THREE.Vector3());
      const maxDimension = Math.max(size.x, size.y, size.z);

      if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
        console.error('Cat1.glb has no visible 3D dimensions; keeping fallback cats.');
        return;
      }

      const scale = 1.35 / maxDimension;
      const scaled = source.clone(true);
      scaled.scale.setScalar(scale);
      const scaledBounds = new THREE.Box3().setFromObject(scaled);
      const center = scaledBounds.getCenter(new THREE.Vector3());

      placeholders.forEach((cat, i) => {
        const model = gltf.animations?.length
          ? SkeletonUtils.clone(source)
          : source.clone(true);
        model.scale.setScalar(scale);
        const modelBounds = new THREE.Box3().setFromObject(model);
        const modelCenter = modelBounds.getCenter(new THREE.Vector3());
        model.position.set(
          spots[i][0] - modelCenter.x,
          -modelBounds.min.y,
          spots[i][1] - modelCenter.z
        );
        model.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
          }
        });
        scene.add(model);
        scene.remove(cat);
      });

      console.info('Successfully added 10 Cat1.glb models.');
    },
    undefined,
    (error) => {
      console.error('Cat1.glb could not load. Visible fallback cats remain in the world.', error);
    }
  );
}
