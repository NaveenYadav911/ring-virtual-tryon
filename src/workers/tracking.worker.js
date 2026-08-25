// ─── Offscreen Web Worker for MediaPipe Tracking (Optional stub) ────────────
self.onmessage = function (e) {
  // Post back empty result for now
  self.postMessage({ type: 'TRACKING_RESULT', landmarks: null });
};
