import * as THREE from 'three';
import { RENDERING_CONFIG } from '../config/rendering.js';

export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
  }

  initialize() {
    this.scene.background = null; // Transparent background for video overlay
  }

  add(object) {
    this.scene.add(object);
  }

  remove(object) {
    this.scene.remove(object);
  }

  dispose() {
    this.scene.clear();
  }
}
