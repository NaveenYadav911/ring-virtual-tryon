import * as THREE from 'three';

/**
 * Calculates palm normal vector from Wrist, Index MCP, and Pinky MCP.
 */
export function calculatePalmNormal(wrist, indexMcp, pinkyMcp) {
  const v1 = new THREE.Vector3().subVectors(indexMcp, wrist);
  const v2 = new THREE.Vector3().subVectors(pinkyMcp, wrist);
  return new THREE.Vector3().crossVectors(v1, v2).normalize();
}

/**
 * Draw 21-point hand skeleton onto a 2D debug canvas overlay.
 */
export function drawHandSkeleton(ctx, landmarks, width, height) {
  if (!ctx || !landmarks || landmarks.length === 0) return;

  ctx.clearRect(0, 0, width, height);

  const CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4],       // Thumb
    [0, 5], [5, 6], [6, 7], [7, 8],       // Index
    [0, 9], [9, 10], [10, 11], [11, 12],  // Middle
    [0, 13], [13, 14], [14, 15], [15, 16],// Ring
    [0, 17], [17, 18], [18, 19], [19, 20],// Pinky
    [5, 9], [9, 13], [13, 17],            // Palm connections
  ];

  ctx.lineWidth = 2;
  ctx.strokeStyle = '#e2e8f0';

  // Draw connections
  for (const [i, j] of CONNECTIONS) {
    const p1 = landmarks[i];
    const p2 = landmarks[j];
    ctx.beginPath();
    ctx.moveTo(p1.x * width, p1.y * height);
    ctx.lineTo(p2.x * width, p2.y * height);
    ctx.stroke();
  }

  // Draw points (Highlight ring finger joint 13 & 14 in gold)
  for (let i = 0; i < landmarks.length; i++) {
    const p = landmarks[i];
    ctx.beginPath();
    ctx.arc(p.x * width, p.y * height, i === 13 || i === 14 ? 6 : 4, 0, 2 * Math.PI);
    ctx.fillStyle = (i === 13 || i === 14) ? '#d97706' : '#6366f1';
    ctx.fill();
  }
}
