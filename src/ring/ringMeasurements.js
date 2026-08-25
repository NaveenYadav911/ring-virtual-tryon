/**
 * Estimates finger width scale factor from landmark positions and ring model metadata.
 */
export function calculateRingScale(mcp, pip, ringInnerDiameterMm, userScaleAdjust = 1.0) {
  // Distance between MCP and PIP in Three.js world space
  const segmentLength = mcp.distanceTo(pip);

  // Approximate proximal phalanx thickness ratio (~0.6 of segment length)
  const estimatedFingerDiameterMetres = segmentLength * 0.6;

  // Convert GLB inner diameter from mm to metres (Three.js units)
  const modelDiameterMetres = (ringInnerDiameterMm || 17.0) / 1000.0;

  // Derived scale factor
  const baseScale = estimatedFingerDiameterMetres / modelDiameterMetres;

  return baseScale * userScaleAdjust;
}
