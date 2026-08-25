import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { TRACKING_CONFIG, MEDIAPIPE_MODEL_URL } from '../config/tracking.js';
import { logger } from '../utils/logger.js';
import { eventBus, EVENTS } from '../core/eventBus.js';

const MODULE = 'HandLandmarker';

export class HandTrackingService {
  constructor() {
    this.landmarker = null;
    this.isReady = false;
    this.lastVideoTime = -1;
  }

  async initialize() {
    logger.info(MODULE, 'Initializing MediaPipe Vision Tasks...');
    try {
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
      );

      this.landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: MEDIAPIPE_MODEL_URL,
          delegate: 'GPU',
        },
        runningMode: TRACKING_CONFIG.runningMode,
        numHands: TRACKING_CONFIG.numHands,
        minHandDetectionConfidence: TRACKING_CONFIG.minHandDetectionConfidence,
        minHandPresenceConfidence: TRACKING_CONFIG.minHandPresenceConfidence,
        minTrackingConfidence: TRACKING_CONFIG.minTrackingConfidence,
      });

      this.isReady = true;
      logger.info(MODULE, 'MediaPipe HandLandmarker ready.');
    } catch (err) {
      logger.error(MODULE, 'Failed to initialize HandLandmarker:', err);
      eventBus.emit(EVENTS.APP_ERROR, { module: MODULE, error: err });
      throw err;
    }
  }

  detectForVideo(videoElement, timestamp) {
    if (!this.isReady || !this.landmarker || !videoElement) return null;
    if (videoElement.currentTime === this.lastVideoTime) return null;
    this.lastVideoTime = videoElement.currentTime;

    try {
      const results = this.landmarker.detectForVideo(videoElement, timestamp);
      return results;
    } catch (err) {
      logger.error(MODULE, 'Tracking error:', err);
      return null;
    }
  }

  dispose() {
    if (this.landmarker) {
      this.landmarker.close();
      this.landmarker = null;
    }
    this.isReady = false;
  }
}
