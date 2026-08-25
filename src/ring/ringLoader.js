import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RING_CONFIG } from '../config/ring.js';
import { logger } from '../utils/logger.js';

const MODULE = 'RingLoader';

export class RingLoader {
  constructor() {
    this.loader = new GLTFLoader();
    this.cache = new Map(); // LRU Cache
  }

  async loadRingModel(modelUrl) {
    if (this.cache.has(modelUrl)) {
      logger.info(MODULE, `Serving model from cache: ${modelUrl}`);
      return this.cache.get(modelUrl).clone();
    }

    logger.info(MODULE, `Loading model: ${modelUrl}`);
    try {
      const gltf = await this._loadGLTF(modelUrl);
      const model = gltf.scene;

      // Center bounding box to (0,0,0)
      const bbox = new THREE.Box3().setFromObject(model);
      const center = bbox.getCenter(new THREE.Vector3());
      model.position.sub(center);

      // Wrap in pivot group so local position offset remains intact
      const pivotGroup = new THREE.Group();
      pivotGroup.add(model);

      // Enable shadow casting & receiving for all meshes
      pivotGroup.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          // Ensure environment map reflections work
          if (child.material) {
            child.material.envMapIntensity = 1.5;
            child.material.needsUpdate = true;
          }
        }
      });

      // LRU cache management
      if (this.cache.size >= RING_CONFIG.CACHE_SIZE) {
        const oldestKey = this.cache.keys().next().value;
        this.cache.delete(oldestKey);
      }
      this.cache.set(modelUrl, pivotGroup);

      return pivotGroup.clone();
    } catch (err) {
      logger.warn(MODULE, `Failed to load ${modelUrl}, falling back to ring_001.glb`, err);
      if (modelUrl !== '/models/rings/ring_001.glb') {
        return this.loadRingModel('/models/rings/ring_001.glb');
      }
      throw err;
    }
  }

  _loadGLTF(url) {
    return new Promise((resolve, reject) => {
      this.loader.load(url, resolve, undefined, reject);
    });
  }
}
