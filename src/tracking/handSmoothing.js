import { SMOOTHING_CONFIG } from '../config/tracking.js';

class OneEuroFilter {
  constructor(minCutoff = SMOOTHING_CONFIG.minCutoff, beta = SMOOTHING_CONFIG.beta, dCutoff = SMOOTHING_CONFIG.dCutoff) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.dCutoff = dCutoff;
    this.x = null;
    this.dx = 0;
    this.lastTime = null;
  }

  alpha(cutoff, dt) {
    const tau = 1.0 / (2 * Math.PI * cutoff);
    return 1.0 / (1.0 + tau / dt);
  }

  filter(val, timestamp) {
    if (this.lastTime === null) {
      this.x = val;
      this.dx = 0;
      this.lastTime = timestamp;
      return val;
    }

    const dt = Math.max((timestamp - this.lastTime) / 1000.0, 0.001);
    this.lastTime = timestamp;

    const dval = (val - this.x) / dt;
    const edx = this.alpha(this.dCutoff, dt);
    this.dx = this.dx + edx * (dval - this.dx);

    const cutoff = this.minCutoff + this.beta * Math.abs(this.dx);
    const ex = this.alpha(cutoff, dt);
    this.x = this.x + ex * (val - this.x);

    return this.x;
  }

  reset() {
    this.x = null;
    this.dx = 0;
    this.lastTime = null;
  }
}

export class HandSmoothingService {
  constructor() {
    this.filters = new Map();
  }

  filterLandmarks(landmarks, timestamp = performance.now()) {
    if (!landmarks) return null;

    return landmarks.map((lm, idx) => {
      const keyX = `${idx}_x`;
      const keyY = `${idx}_y`;
      const keyZ = `${idx}_z`;

      if (!this.filters.has(keyX)) {
        this.filters.set(keyX, new OneEuroFilter());
        this.filters.set(keyY, new OneEuroFilter());
        this.filters.set(keyZ, new OneEuroFilter());
      }

      return {
        x: this.filters.get(keyX).filter(lm.x, timestamp),
        y: this.filters.get(keyY).filter(lm.y, timestamp),
        z: this.filters.get(keyZ).filter(lm.z, timestamp),
      };
    });
  }

  reset() {
    this.filters.forEach(f => f.reset());
  }
}

export const handSmoothingService = new HandSmoothingService();
