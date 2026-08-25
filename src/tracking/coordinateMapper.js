import * as THREE from 'three';
import { RENDERING_CONFIG } from '../config/rendering.js';

/**
 * Converts MediaPipe normalized image landmark [0..1] + relative z into
 * Three.js camera/world space coordinates.
 */
export function mapLandmarkToThreeSpace(landmark, camera, distanceZ = 2.0) {
  // 1. Normalized device coordinates [-1 .. 1]
  // MediaPipe: x=0 (left), y=0 (top). Three.js: x=-1 (left), y=1 (top)
  const ndcX = (landmark.x - 0.5) * 2;
  const ndcY = -(landmark.y - 0.5) * 2;

  // 2. Unproject using camera perspective frustum at distanceZ
  const v = new THREE.Vector3(ndcX, ndcY, 0.5);
  v.unproject(camera);

  // Direction vector from camera origin through NDC point
  const dir = v.sub(camera.position).normalize();

  // Position at specified distance in front of camera
  const targetPos = camera.position.clone().add(dir.multiplyScalar(distanceZ));

  // Incorporate relative z offset from MediaPipe
  // Landmark z is roughly scaled similar to x/y width in image
  targetPos.z -= (landmark.z || 0) * 0.5;

  return targetPos;
}

/**
 * Convert array of landmarks to Three.js Vector3 objects.
 */
export function mapLandmarksToThreeSpace(landmarks, camera, distanceZ = 2.0) {
  if (!landmarks) return [];
  return landmarks.map(lm => mapLandmarkToThreeSpace(lm, camera, distanceZ));
}
