import * as THREE from 'three';

export function setupEnvironment(scene) {
  // Generate a soft studio PMREM environment reflection map
  const pmremGenerator = new THREE.PMREMGenerator(scene.renderer || new THREE.WebGLRenderer());
  pmremGenerator.compileEquirectangularShader();
  
  // Clean default room environment for realistic metal reflections
  const roomScene = new THREE.Scene();
  const light = new THREE.PointLight(0xffffff, 10, 10);
  light.position.set(0, 2, 2);
  roomScene.add(light);
  
  const envMap = pmremGenerator.fromScene(roomScene).texture;
  scene.environment = envMap;
}
