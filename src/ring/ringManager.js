import * as THREE from 'three';
import { RingLoader } from './ringLoader.js';
import { calculateRingTransform } from './ringTransform.js';
import { calculateRingScale } from './ringMeasurements.js';
import { mapLandmarksToThreeSpace } from '../tracking/coordinateMapper.js';
import { extractRingFingerLandmarks } from '../tracking/fingerDetection.js';
import { logger } from '../utils/logger.js';
import { RING_CONFIG } from '../config/ring.js';

const MODULE = 'RingManager';

export class RingManager {
  constructor(scene) {
    this.scene = scene;
    this.ringLoader = new RingLoader();
    this.currentMesh = null;
    this.currentMetadata = null;
    this.userScaleAdjust = 1.0;
  }

  async setRing(ringMetadata) {
    this.currentMetadata = ringMetadata;
    logger.info(MODULE, `Selecting ring: ${ringMetadata.name}`);

    try {
      const model = await this.ringLoader.loadRingModel(ringMetadata.modelPath);
      
      if (this.currentMesh) {
        this.scene.remove(this.currentMesh);
      }

      this.currentMesh = model;
      this.currentMesh.visible = false;
      this.scene.add(this.currentMesh);
    } catch (err) {
      logger.error(MODULE, 'Failed to set ring model:', err);
    }
  }

  setUserScaleAdjust(scale) {
    this.userScaleAdjust = scale;
  }

  update(landmarks2D, camera) {
    if (!this.currentMesh || !landmarks2D || landmarks2D.length < 21) {
      if (this.currentMesh) this.currentMesh.visible = false;
      return;
    }

    // 1. Map landmarks into Three.js 3D space
    const landmarks3D = mapLandmarksToThreeSpace(landmarks2D, camera, 2.0);
    const finger = extractRingFingerLandmarks(landmarks3D);

    if (!finger) {
      this.currentMesh.visible = false;
      return;
    }

    // 2. Calculate transform
    const { position, quaternion } = calculateRingTransform(
      finger.mcp,
      finger.pip,
      finger.wrist,
      finger.indexMcp,
      finger.pinkyMcp
    );

    // 3. Smooth update via LERP
    this.currentMesh.position.lerp(position, RING_CONFIG.LERP_FACTOR);
    this.currentMesh.quaternion.slerp(quaternion, RING_CONFIG.LERP_FACTOR);

    // 4. Calculate & apply scale
    const scale = calculateRingScale(
      finger.mcp,
      finger.pip,
      this.currentMetadata?.innerDiameterMm ?? 17.0,
      this.userScaleAdjust
    );

    this.currentMesh.scale.setScalar(scale);
    this.currentMesh.visible = true;
  }

  hide() {
    if (this.currentMesh) {
      this.currentMesh.visible = false;
    }
  }

  dispose() {
    if (this.currentMesh) {
      this.scene.remove(this.currentMesh);
      this.currentMesh = null;
    }
  }
}
