import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

export function createCube() {
  const geometry = new THREE.BoxGeometry();
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });

  const cube = new THREE.Mesh(geometry, material);

   // Optional: lower it slightly so your cube sits "on" it
  cube.position.y = .5;
  return cube;
}