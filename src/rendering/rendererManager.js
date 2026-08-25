import * as THREE from 'three';
import { RENDERING_CONFIG } from '../config/rendering.js';

export class RendererManager {
  constructor() {
    this.renderer = null;
  }

  initialize(canvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas: canvasElement,
      alpha: true, // Transparent overlay over video
      antialias: RENDERING_CONFIG.antialias,
      powerPreference: 'high-performance',
    });

    this.renderer.setPixelRatio(RENDERING_CONFIG.pixelRatio);
    this.renderer.setSize(canvasElement.clientWidth, canvasElement.clientHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    if (RENDERING_CONFIG.shadowsEnabled) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
  }

  setSize(width, height) {
    if (this.renderer) {
      this.renderer.setSize(width, height, false);
    }
  }

  render(scene, camera) {
    if (this.renderer && scene && camera) {
      this.renderer.render(scene, camera);
    }
  }

  dispose() {
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
  }
}
