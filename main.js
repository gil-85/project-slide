import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

import { createScene } from './core/scene.js';
import { createCamera } from './core/camera.js';
import { createRenderer } from './core/renderer.js';

import { createPlayer } from './objects/player.js';
import { createBackground } from './objects/background.js';
import { createGround } from './objects/ground.js';

import { handleResize } from './utils/resize.js';

import { initControls, updateMovement, updateCamera, velocity } from './controls/movement.js';



// Core setup
const scene= createScene();
const camera= createCamera();
const renderer= createRenderer();

// Object
const { player, playerBody } = createPlayer();

const sky= createBackground();
const ground= createGround();

//scene.add(camera);
scene.add(player);
scene.add(sky);
scene.add(ground);

const cameraRig = new THREE.Object3D();

camera.position.set(0, 3, 8);

cameraRig.add(camera);
scene.add(cameraRig);

// Resize handling
handleResize(camera, renderer);

// Controls
initControls();

// Animation loop
let lastTime = 0;

function animate(time) {
  requestAnimationFrame(animate);

  if (!lastTime) lastTime = time; // 👈 prevent big jump

  const delta = (time - lastTime) / 1000;
  lastTime = time;

  updateMovement(player,playerBody, delta);
  updateCamera(player, velocity, cameraRig, delta, camera);

  sky.position.copy(camera.position);
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);