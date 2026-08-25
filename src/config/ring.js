// ─── Ring config ─────────────────────────────────────────────────────────────

import * as THREE from 'three';

export const RING_CONFIG = {
  // After Blender Z-up → glTF/Three.js Y conversion,
  // the ring hole axis is the local Y-axis.
  HOLE_AXIS: new THREE.Vector3(0, 1, 0),

  // Ring center = midpoint between MCP (13) and PIP (14)
  POSITION_BLEND: 0.5,

  // GLB lazy-load LRU cache size (number of models kept in memory)
  CACHE_SIZE: 3,

  // User scale adjustment limits
  MIN_SCALE_ADJUST: 0.5,
  MAX_SCALE_ADJUST: 2.0,
  DEFAULT_SCALE_ADJUST: 1.0,

  // Depth at which the ring is placed in Three.js camera space (metres)
  HAND_PLANE_DEPTH: -2.0,

  // Ring position/rotation lerp factor per frame (smoothing)
  LERP_FACTOR: 0.25,
};
