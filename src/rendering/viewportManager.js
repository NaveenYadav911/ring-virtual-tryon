import { logger } from '../utils/logger.js';

const MODULE = 'ViewportManager';

export class ViewportManager {
  constructor(container, videoWrapper, video, canvas, overlayCanvas, onResizeCallback) {
    this.container = container;
    this.videoWrapper = videoWrapper;
    this.video = video;
    this.canvas = canvas;
    this.overlayCanvas = overlayCanvas;
    this.onResizeCallback = onResizeCallback;
    this.resizeObserver = null;
  }

  initialize() {
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    if (this.container) {
      this.resizeObserver.observe(this.container);
    }
    if (this.video) {
      this.video.addEventListener('loadedmetadata', () => this.handleResize());
    }
    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('orientationchange', () => this.handleResize());
    this.handleResize();
  }

  handleResize() {
    if (!this.container || !this.videoWrapper || !this.canvas) return;

    const containerW = this.container.clientWidth;
    const containerH = this.container.clientHeight;
    if (containerW === 0 || containerH === 0) return;

    const videoW = this.video?.videoWidth || 1280;
    const videoH = this.video?.videoHeight || 720;
    const videoAspect = videoW / videoH;
    const containerAspect = containerW / containerH;

    let fitW, fitH;
    if (containerAspect > videoAspect) {
      fitH = containerH;
      fitW = containerH * videoAspect;
    } else {
      fitW = containerW;
      fitH = containerW / videoAspect;
    }

    fitW = Math.floor(fitW);
    fitH = Math.floor(fitH);

    // Apply exact dimensions to video wrapper box
    this.videoWrapper.style.width = `${fitW}px`;
    this.videoWrapper.style.height = `${fitH}px`;

    this.canvas.width = fitW;
    this.canvas.height = fitH;

    if (this.overlayCanvas) {
      this.overlayCanvas.width = fitW;
      this.overlayCanvas.height = fitH;
    }

    if (this.onResizeCallback) {
      this.onResizeCallback(fitW, fitH);
    }
  }

  dispose() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    window.removeEventListener('resize', () => this.handleResize());
    window.removeEventListener('orientationchange', () => this.handleResize());
  }
}
