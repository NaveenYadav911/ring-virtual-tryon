import { CameraService } from '../camera/cameraService.js';
import { HandTrackingService } from '../tracking/handLandmarker.js';
import { handSmoothingService } from '../tracking/handSmoothing.js';
import { SceneManager } from '../rendering/sceneManager.js';
import { RendererManager } from '../rendering/rendererManager.js';
import { CameraRig } from '../rendering/cameraRig.js';
import { ViewportManager } from '../rendering/viewportManager.js';
import { setupLighting } from '../rendering/lighting.js';
import { setupEnvironment } from '../rendering/environment.js';
import { RingManager } from '../ring/ringManager.js';
import { performanceMonitor } from '../optimization/performanceMonitor.js';
import { drawHandSkeleton } from '../tracking/landmarkUtils.js';
import { stateManager, APP_STATES } from './stateManager.js';
import { eventBus, EVENTS } from './eventBus.js';
import { logger } from '../utils/logger.js';

const MODULE = 'TryonManager';

export class TryonManager {
  constructor() {
    this.cameraService = new CameraService();
    this.trackingService = new HandTrackingService();
    this.sceneManager = new SceneManager();
    this.rendererManager = new RendererManager();
    this.cameraRig = new CameraRig();
    this.ringManager = null;
    this.viewportManager = null;

    this.container = null;
    this.videoWrapper = null;
    this.videoElement = null;
    this.webglCanvas = null;
    this.overlayCanvas = null;
    this.overlayCtx = null;

    this.animationFrameId = null;
    this.isRunning = false;
    this.debugOverlay = true;
  }

  async initialize({ container, videoWrapper, videoElement, webglCanvas, overlayCanvas }) {
    logger.info(MODULE, 'Initializing TryonManager...');
    stateManager.setAppState(APP_STATES.INITIALIZING);

    this.container = container;
    this.videoWrapper = videoWrapper;
    this.videoElement = videoElement;
    this.webglCanvas = webglCanvas;
    this.overlayCanvas = overlayCanvas;
    if (overlayCanvas) {
      this.overlayCtx = overlayCanvas.getContext('2d');
    }

    try {
      // 1. Setup Camera
      stateManager.setAppState(APP_STATES.CAMERA_REQUEST);
      await this.cameraService.initialize(videoElement);

      // 2. Setup Three.js rendering
      this.sceneManager.initialize();
      setupLighting(this.sceneManager.scene);
      setupEnvironment(this.sceneManager.scene);

      this.rendererManager.initialize(webglCanvas);
      this.ringManager = new RingManager(this.sceneManager.scene);

      // 3. Setup Viewport resize sync with video aspect ratio
      this.viewportManager = new ViewportManager(
        container,
        videoWrapper,
        videoElement,
        webglCanvas,
        overlayCanvas,
        (w, h) => {
          this.rendererManager.setSize(w, h);
          this.cameraRig.updateAspect(w / h);
        }
      );
      this.viewportManager.initialize();

      // 4. Initialize Hand Tracking
      stateManager.setAppState(APP_STATES.LOADING_MODEL);
      await this.trackingService.initialize();

      // 5. Listen to event bus for UI actions
      eventBus.on(EVENTS.RING_SELECTED, ({ ringId }) => {
        fetch('/data/rings.json')
          .then(res => res.json())
          .then(rings => {
            const selected = rings.find(r => r.id === ringId);
            if (selected) {
              this.ringManager.setRing(selected);
            }
          });
      });

      eventBus.on(EVENTS.SIZE_CHANGED, ({ value }) => {
        if (this.ringManager) {
          this.ringManager.setUserScaleAdjust(value);
        }
      });

      stateManager.setAppState(APP_STATES.READY);
      this.start();
    } catch (err) {
      logger.error(MODULE, 'Initialization failed:', err);
      stateManager.setAppState(APP_STATES.ERROR);
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;

    const renderLoop = (timestamp) => {
      if (!this.isRunning) return;

      performanceMonitor.tick();

      // 1. Run MediaPipe tracking
      if (this.cameraService.isReady && this.trackingService.isReady) {
        const results = this.trackingService.detectForVideo(this.videoElement, timestamp);

        if (results && results.landmarks && results.landmarks.length > 0) {
          stateManager.setAppState(APP_STATES.TRACKING);
          const rawLandmarks = results.landmarks[0];
          
          // Apply 1-Euro Filter smoothing
          const smoothedLandmarks = handSmoothingService.filterLandmarks(rawLandmarks, timestamp);
          stateManager.setLandmarks(smoothedLandmarks, results.handedness?.[0]);

          // Update Ring position & transform
          this.ringManager.update(smoothedLandmarks, this.cameraRig.camera);

          // Draw skeleton overlay
          if (this.debugOverlay && this.overlayCtx) {
            drawHandSkeleton(
              this.overlayCtx,
              smoothedLandmarks,
              this.overlayCanvas.width,
              this.overlayCanvas.height
            );
          }
        } else {
          stateManager.setAppState(APP_STATES.NO_HAND);
          stateManager.clearLandmarks();
          this.ringManager.hide();
          if (this.overlayCtx) {
            this.overlayCtx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height);
          }
        }
      }

      // 2. Render Three.js scene
      this.rendererManager.render(this.sceneManager.scene, this.cameraRig.camera);

      this.animationFrameId = requestAnimationFrame(renderLoop);
    };

    this.animationFrameId = requestAnimationFrame(renderLoop);
  }

  toggleDebugOverlay(enabled) {
    this.debugOverlay = enabled;
    if (!enabled && this.overlayCtx) {
      this.overlayCtx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height);
    }
  }

  stop() {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  dispose() {
    this.stop();
    this.cameraService.dispose();
    this.trackingService.dispose();
    this.sceneManager.dispose();
    this.rendererManager.dispose();
    if (this.viewportManager) this.viewportManager.dispose();
    if (this.ringManager) this.ringManager.dispose();
  }
}
