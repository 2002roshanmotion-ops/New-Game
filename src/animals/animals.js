import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const loader = new GLTFLoader();

function makeFallbackCat(THREE, scene, x, z, index) {
  const cat = new THREE.Group();
  cat.name = `FallbackCat${index}`;
  const fur = new THREE.MeshStandardMaterial({ color: index % 2 ? '#d98b55' : '#f0c28b', roughness: 0.9 });
  const dark = new THREE.MeshStandardMaterial({ color: '#38251f' });
  const pink = new THREE.MeshStandardMaterial({ color: '#e99aa9' });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 12), fur);
  body.scale.set(1.25, 0.78, 0.72);
  body.position.y = 0.55;
  cat.add(body);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.82, 0.35);
  cat.add(headPivot);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), fur);
  headPivot.add(head);
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.32, 4), fur);
    ear.position.set(side * 0.21, 0.27, 0.02);
    headPivot.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.18, 4), pink);
    inner.position.set(side * 0.21, 0.28, 0.055);
    headPivot.add(inner);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), dark);
    eye.position.set(side * 0.12, 0.04, 0.30);
    headPivot.add(eye);
  }

  const legs = [];
  for (const xSide of [-0.27, 0.27]) {
    for (const zSide of [-0.22, 0.22]) {
      const pivot = new THREE.Group();
      pivot.position.set(xSide, 0.42, zSide);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.42, 10), fur);
      leg.position.y = -0.19;
      pivot.add(leg);
      cat.add(pivot);
      legs.push(pivot);
    }
  }

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.65, -0.38);
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.75, 8), fur);
  tail.position.z = -0.34;
  tail.rotation.x = Math.PI / 2.8;
  tailPivot.add(tail);
  cat.add(tailPivot);

  cat.position.set(x, 0, z);
  cat.traverse((part) => {
    if (part.isMesh) {
      part.castShadow = true;
      part.receiveShadow = true;
    }
  });
  scene.add(cat);
  return { root: cat, legs, tailPivot, headPivot, mixer: null, phase: index * 0.8, baseZ: z };
}

export function createAnimals(THREE, scene) {
  const spots = [
    [-8, 2], [8, 2], [-8, 7], [8, 7], [-8, 12],
    [8, 12], [-8, 17], [8, 17], [-10, 22], [10, 22]
  ];
  const actors = spots.map(([x, z], i) => makeFallbackCat(THREE, scene, x, z, i + 1));

  const modelUrl = new URL('../../assets/animals/Cat1.glb', import.meta.url).href;
  loader.load(modelUrl, (gltf) => {
    const source = gltf.scene;
    const size = new THREE.Box3().setFromObject(source).getSize(new THREE.Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
      console.error('Cat1.glb has no valid 3D dimensions; procedural cats remain visible.');
      return;
    }
    const scale = 1.35 / maxDimension;
    actors.forEach((actor, i) => {
      const model = gltf.animations?.length ? SkeletonUtils.clone(source) : source.clone(true);
      model.scale.setScalar(scale);
      const bounds = new THREE.Box3().setFromObject(model);
      const center = bounds.getCenter(new THREE.Vector3());
      model.position.set(spots[i][0] - center.x, -bounds.min.y, spots[i][1] - center.z);
      model.name = `Cat${i + 1}`;
      model.traverse((node) => {
        if (node.isMesh) { node.castShadow = true; node.receiveShadow = true; }
      });
      scene.add(model);
      scene.remove(actor.root);
      const mixer = gltf.animations?.length ? new THREE.AnimationMixer(model) : null;
      if (mixer) {
        const walkClip = gltf.animations.find((clip) => /walk|run|move/i.test(clip.name)) || gltf.animations[0];
        mixer.clipAction(walkClip).play();
      }
      actors[i] = { root: model, legs: [], tailPivot: null, headPivot: null, mixer, phase: i * 0.8, baseZ: spots[i][1] };
    });
    console.info('Loaded 10 cat models.');
  }, undefined, (error) => {
    console.error('Cat1.glb failed to load; animated procedural cats remain visible.', error);
  });

  // Called every frame by the main game loop.
  return {
    update(delta, elapsed) {
      actors.forEach((actor, i) => {
        if (actor.mixer) {
          actor.mixer.update(delta);
        } else {
          const gait = elapsed * 7 + actor.phase;
          actor.root.position.z = actor.baseZ + Math.sin(elapsed * 0.7 + actor.phase) * 0.8;
          actor.root.position.y = Math.abs(Math.sin(gait)) * 0.07;
          actor.root.rotation.y = Math.sin(elapsed * 0.7 + actor.phase) >= 0 ? 0 : Math.PI;
          actor.legs.forEach((leg, legIndex) => {
            const offset = legIndex === 0 || legIndex === 3 ? 0 : Math.PI;
            leg.rotation.x = Math.sin(gait + offset) * 0.55;
          });
          if (actor.tailPivot) actor.tailPivot.rotation.x = Math.sin(elapsed * 3 + actor.phase) * 0.28;
          if (actor.headPivot) actor.headPivot.rotation.x = Math.sin(gait * 0.5) * 0.035;
        }
      });
    }
  };
}
