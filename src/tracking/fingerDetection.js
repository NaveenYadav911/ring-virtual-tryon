import { TRACKING_CONFIG } from '../config/tracking.js';

/**
 * Extracts ring finger landmarks (MCP, PIP, DIP, TIP) and supporting palm landmarks.
 */
export function extractRingFingerLandmarks(landmarks) {
  if (!landmarks || landmarks.length < 21) return null;

  const { RING_FINGER, WRIST, INDEX_MCP, PINKY_MCP } = TRACKING_CONFIG;

  return {
    wrist: landmarks[WRIST],
    indexMcp: landmarks[INDEX_MCP],
    pinkyMcp: landmarks[PINKY_MCP],
    mcp: landmarks[RING_FINGER.MCP],
    pip: landmarks[RING_FINGER.PIP],
    dip: landmarks[RING_FINGER.DIP],
    tip: landmarks[RING_FINGER.TIP],
  };
}
