import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';
export { THREE };
import { createPlayer } from './assets/gameObjects.js';
createPlayer();
///////////////////// SIZE
const width = window.innerWidth;
const height = window.innerHeight;
//////////////////////////////////////////
const log= document.querySelector('#log');
log.textContent= `hihi`;
//const infos= document.querySelector('#infos');


///////////////////// SCENE
const scene = new THREE.Scene();
//scene.background = makeTexture(['#035', '#000'], 1, 'y', true);
///////////////////// ///////////////////// 


///////////////////// LIGHT
///// AMBIENT LIGHT
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
//// DIRECTIONAL LIGHT
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(0, 100, 5);
///////////////////////////////////////////////////////////
///////////////////// CAM
const cam = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);

// renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));////////////////// ???

// rendering the scene
const container = document.querySelector('#threejs-container');
container.append(renderer.domElement);


function animate() {
  requestAnimationFrame(animate);
  
  // ctrl();
  // collide();
  // floorSetPos();
  // logging();
  
  renderer.render(scene, cam);
}
animate();

console.log(`main.js`);

