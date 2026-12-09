import { createTerrain } from './terrain.js';
import { createRoads } from './roads.js';
import { createSky } from './sky.js';
import { createAnimals } from '../animals/animals.js';

export function createWorld(THREE, scene) {
  createSky(THREE, scene);
  createTerrain(THREE, scene);
  createRoads(THREE, scene);
  createAnimals(THREE, scene);
  return { scene };
}
