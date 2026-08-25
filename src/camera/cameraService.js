import { eventBus, EVENTS } from '../core/eventBus.js';
import { logger } from '../utils/logger.js';

const MODULE = 'CameraService';

export class CameraService {
  constructor() {
    this.video  = null;
    this.stream = null;
    this._ready = false;
  }

  get isReady()    { return this._ready; }
  get videoWidth() { return this.video?.videoWidth  ?? 0; }
  get videoHeight(){ return this.video?.videoHeight ?? 0; }
  get aspectRatio(){ return this.videoWidth / (this.videoHeight || 1); }

  async initialize(videoElement) {
    this.video = videoElement;
    logger.info(MODULE, 'Requesting camera…');

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      this.video.srcObject = this.stream;
      await new Promise((res, rej) => {
        this.video.onloadedmetadata = res;
        this.video.onerror = rej;
      });
      await this.video.play();
      this._ready = true;
      logger.info(MODULE, `Ready ${this.videoWidth}×${this.videoHeight}`);
      eventBus.emit(EVENTS.CAMERA_READY, { width: this.videoWidth, height: this.videoHeight });
    } catch (err) {
      logger.error(MODULE, 'Camera access failed:', err.message);
      eventBus.emit(EVENTS.CAMERA_ERROR, { error: err });
      throw err;
    }
  }

  dispose() {
    this.stream?.getTracks().forEach(t => t.stop());
    if (this.video) this.video.srcObject = null;
    this._ready = false;
    logger.info(MODULE, 'Disposed');
  }
}
