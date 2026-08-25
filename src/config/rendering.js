// ─── Rendering config ────────────────────────────────────────────────────────

const _isMobile = () =>
  window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window;

export const RENDERING_CONFIG = {
  get isMobile() { return _isMobile(); },
  get antialias() { return !_isMobile(); },
  get pixelRatio() { return Math.min(window.devicePixelRatio, _isMobile() ? 1.5 : 2); },
  get shadowsEnabled() { return !_isMobile(); },
  get targetFPS() { return _isMobile() ? 30 : 60; },

  backgroundColor: 0x000000,

  // Three.js PerspectiveCamera
  cameraFOV: 65,      // degrees — matches estimated webcam FOV
  cameraNear: 0.001,
  cameraFar: 100,
};
