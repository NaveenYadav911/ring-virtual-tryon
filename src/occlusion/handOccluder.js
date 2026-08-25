import * as THREE from 'three';

export class HandOccluder {
  constructor() {
    this.material = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
    });
  }
}
