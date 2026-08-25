import { stateManager } from '../core/stateManager.js';

export class PerformanceMonitor {
  constructor() {
    this.frameCount = 0;
    this.lastTime = performance.now();
  }

  tick() {
    this.frameCount++;
    const now = performance.now();
    if (now - this.lastTime >= 1000) {
      const fps = Math.round((this.frameCount * 1000) / (now - this.lastTime));
      stateManager.setFPS(fps);
      this.frameCount = 0;
      this.lastTime = now;
    }
  }
}

export const performanceMonitor = new PerformanceMonitor();
