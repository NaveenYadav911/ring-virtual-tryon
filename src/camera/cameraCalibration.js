// ─── Camera Calibration ────────────────────────────────────────────────────────

import { RENDERING_CONFIG } from '../config/rendering.js';

export class CameraCalibration {
  constructor() {
    this.fov = RENDERING_CONFIG.cameraFOV;
    this.aspectRatio = 1.0;
    this.offsetX = 0;
    this.offsetY = 0;
    this.scaleMultiplier = 1.0;
  }

  updateAspectRatio(width, height) {
    if (height > 0) {
      this.aspectRatio = width / height;
    }
  }

  setCalibration(fov, offsetX = 0, offsetY = 0, scaleMultiplier = 1.0) {
    this.fov = fov;
    this.offsetX = offsetX;
    this.offsetY = offsetY;
    this.scaleMultiplier = scaleMultiplier;
  }
}

export const cameraCalibration = new CameraCalibration();
