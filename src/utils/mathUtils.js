import * as THREE from 'three';

/** Clamp a value between min and max. */
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/** Linear interpolation between a and b by t. */
export const lerp = (a, b, t) => a + (b - a) * t;

/** Convert degrees to radians. */
export const degToRad = (deg) => deg * (Math.PI / 180);

/** Compute distance between two {x,y,z} objects. */
export function distance3(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/** Midpoint between two {x,y,z} objects. */
export const midpoint3 = (a, b) => ({
  x: (a.x + b.x) * 0.5,
  y: (a.y + b.y) * 0.5,
  z: (a.z + b.z) * 0.5,
});

/** Build an orthonormal basis (right, up, forward) from a forward vector and a world up hint. */
export function buildBasis(forward, upHint = new THREE.Vector3(0, 1, 0)) {
  const f = forward.clone().normalize();
  const r = new THREE.Vector3().crossVectors(upHint, f).normalize();
  const u = new THREE.Vector3().crossVectors(f, r).normalize();
  return { right: r, up: u, forward: f };
}
