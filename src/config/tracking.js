// ─── Tracking / MediaPipe config ─────────────────────────────────────────────

export const MEDIAPIPE_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task';

export const MEDIAPIPE_MODEL_LITE_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

export const TRACKING_CONFIG = {
  numHands: 1,
  minHandDetectionConfidence: 0.5,
  minHandPresenceConfidence: 0.5,
  minTrackingConfidence: 0.5,
  runningMode: 'VIDEO',

  // Ring finger landmark indices (MediaPipe 21-point schema)
  RING_FINGER: { MCP: 13, PIP: 14, DIP: 15, TIP: 16 },

  // Supporting landmarks for palm normal calculation
  WRIST: 0,
  INDEX_MCP: 5,
  PINKY_MCP: 17,
};

// 1-Euro Filter parameters — tune beta (speed coefficient) to reduce lag
export const SMOOTHING_CONFIG = {
  minCutoff: 1.0,   // lower = smoother but more lag
  beta: 0.3,        // higher = less lag on fast motion
  dCutoff: 1.0,
};
