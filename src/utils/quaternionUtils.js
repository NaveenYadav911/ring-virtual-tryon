import * as THREE from 'three';

/**
 * Build a quaternion that rotates fromAxis to toAxis.
 * Used to align the ring's hole axis (local Y) to the finger forward vector.
 */
export function quaternionFromTo(fromAxis, toAxis) {
  return new THREE.Quaternion().setFromUnitVectors(
    fromAxis.clone().normalize(),
    toAxis.clone().normalize(),
  );
}

/**
 * Build a quaternion from an orthonormal basis matrix.
 * right, up, forward must all be normalised THREE.Vector3.
 */
export function quaternionFromBasis(right, up, forward) {
  const m = new THREE.Matrix4().makeBasis(right, up, forward);
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

/**
 * Smoothly interpolate between two quaternions (slerp).
 */
export function slerpQuaternion(from, to, alpha) {
  return from.clone().slerp(to, alpha);
}
