import * as THREE from 'three';
import { RING_CONFIG } from '../config/ring.js';
import { calculatePalmNormal } from '../tracking/landmarkUtils.js';

/**
 * Calculates world position and quaternion orientation for the ring.
 *
 * Requirements:
 * - Position: Midpoint between Ring MCP (13) and Ring PIP (14)
 * - Forward direction: Vector from MCP -> PIP
 * - Ring local Y-axis is aligned to Forward direction (derived from Blender Z-up glTF export)
 */
export function calculateRingTransform(mcp, pip, wrist, indexMcp, pinkyMcp) {
  // 1. Position: midpoint of MCP & PIP
  const position = new THREE.Vector3().addVectors(mcp, pip).multiplyScalar(RING_CONFIG.POSITION_BLEND);

  // 2. Finger direction (Forward)
  const forward = new THREE.Vector3().subVectors(pip, mcp).normalize();

  // 3. Palm normal
  const palmNormal = calculatePalmNormal(wrist, indexMcp, pinkyMcp);

  // 4. Derive orthonormal basis (Right, Up, Forward)
  const right = new THREE.Vector3().crossVectors(palmNormal, forward).normalize();
  const up = new THREE.Vector3().crossVectors(forward, right).normalize();

  // 5. Create rotation matrix
  const matrix = new THREE.Matrix4().makeBasis(right, forward, up);
  const quaternion = new THREE.Quaternion().setFromRotationMatrix(matrix);

  return { position, quaternion };
}
