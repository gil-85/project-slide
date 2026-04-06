import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

export function createRenderer() {
  const canvas = document.querySelector('#webgl');

  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(window.innerWidth, window.innerHeight);

  return renderer;
}