import * as THREE from 'three';
import { RENDERING_CONFIG } from '../config/rendering.js';

export class CameraRig {
  constructor() {
    this.camera = new THREE.PerspectiveCamera(
      RENDERING_CONFIG.cameraFOV,
      16 / 9,
      RENDERING_CONFIG.cameraNear,
      RENDERING_CONFIG.cameraFar
    );
    this.camera.position.set(0, 0, 0);
    this.camera.lookAt(0, 0, -1);
  }

  updateAspect(aspectRatio) {
    this.camera.aspect = aspectRatio;
    this.camera.updateProjectionMatrix();
  }

  setFOV(fov) {
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
  }
}
