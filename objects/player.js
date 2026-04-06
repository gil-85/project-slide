import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

export function createPlayer() {
  const player = new THREE.Object3D();

  const geometry = new THREE.BoxGeometry(1,.5, 2);
  const material = new THREE.MeshBasicMaterial({ color: 0x00eeff });

  const playerBody = new THREE.Mesh(geometry, material);

  player.position.y = 1;
  player.add(playerBody);

  return { player, playerBody };
}

