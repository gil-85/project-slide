import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';


const keys = {
  KeyW: false,
  KeyA: false,
  KeyS: false,
  KeyD: false,
  KeyJ: false,
  KeyL: false,
  
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false,
};

export let velocity = new THREE.Vector3();
let rotationVelocity = 0;

// const cameraOffset = new THREE.Vector3(0, 2, 6);

// let currentCameraPos = new THREE.Vector3();
// let currentLookAt = new THREE.Vector3();



export function initControls() {
  window.addEventListener('keydown', (e) => {
    if (e.code in keys) keys[e.code] = true;
  });
  
  window.addEventListener('keyup', (e) => {
    if (e.code in keys) keys[e.code] = false;
  });
}



export function updateMovement(player, playerBody, delta) {
  
  // const isMoving = keys.KeyW || keys.KeyS || keys.ArrowLeft || keys.ArrowRight;

  // const currentFriction = isMoving ? 1 : 3;
  // velocity.multiplyScalar(1 - currentFriction * delta);


  const accel = 50;
  const maxSpeed = 50;
  const friction = .7;

  const rotAccel = 10;
  const rotFriction = 1;

  const sideAccel = 20;

  const returnSpeed = 5;

  // 🧭 Get forward & right directions (based on rotation)
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(player.quaternion);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(player.quaternion);
  
  // project forward velocity
  const forwardSpeed = velocity.dot(forward);
  const forwardComponent = forward.clone().multiplyScalar(forwardSpeed);

  // 🚀 Acceleration (adds to world velocity)
  if (keys.KeyW) velocity.add(forward.clone().multiplyScalar(accel * delta));
  if (keys.KeyS) velocity.add(forward.clone().multiplyScalar(-accel * delta));

   // 🚀 Side acceleration
  if (keys.ArrowLeft) velocity.add(right.clone().multiplyScalar(-sideAccel * delta));
  if (keys.ArrowRight) velocity.add(right.clone().multiplyScalar(sideAccel * delta));

  // 🌀 Rotation
  if (keys.KeyA) rotationVelocity += rotAccel * delta;
  if (keys.KeyD) rotationVelocity -= rotAccel * delta;
  
  const isBraking = keys.ArrowLeft || keys.ArrowRight;
  
if (isBraking) {
  const brakeFactor = 2; // stronger
  
  // recompute fresh forward component (important)
  const forwardSpeedNow = velocity.dot(forward);
  const forwardNow = forward.clone().multiplyScalar(forwardSpeedNow);

  const reducedForward = forwardNow.clone().multiplyScalar(Math.exp(-brakeFactor * delta));
  
  velocity.sub(forwardNow);
  velocity.add(reducedForward);
}

// 🧱 Clamp speed
if (velocity.length() > maxSpeed) {
    velocity.normalize().multiplyScalar(maxSpeed);
  }
  
  // 🧊 Friction (world space)
  velocity.multiplyScalar(1 - friction * delta);
  rotationVelocity -= rotationVelocity * rotFriction * delta;

  // 🎯 Apply movement (world space now!)
  player.position.add(velocity.clone().multiplyScalar(delta));
  player.rotation.y += rotationVelocity * delta;
  
  // 🎨 Tilt
  let targetTilt = 0;
  if (keys.ArrowLeft)targetTilt = 0.4;  
  if (keys.ArrowRight)targetTilt = -0.4;
    
  playerBody.rotation.z += (targetTilt - playerBody.rotation.z) * returnSpeed * delta;
}



// export function updateCamera(player, velocity, cameraRig, delta) {
  
//   const followSpeed = 10;
//   const rotSpeed = 10;
  
//   // 🎯 Position follow
//   const targetPos = player.position.clone().add(new THREE.Vector3(0, 2, 0));
//   cameraRig.position.lerp(targetPos, followSpeed * delta);

//   // 🧭 Movement direction
//   const moveDir = velocity.clone();
//   moveDir.y = 0;

//   if (moveDir.length() === 0) {
//     moveDir.set(0, 0, -1).applyQuaternion(player.quaternion);
//   } else {
  //     moveDir.normalize();
  //   }
  
  //   // 🎯 Corrected angle (forward = -Z)
//   const angle = Math.atan2(-moveDir.x, -moveDir.z);

//   // 🧲 Stable rotation (NO FLIP)
//   let deltaAngle = angle - cameraRig.rotation.y;
//   deltaAngle = Math.atan2(Math.sin(deltaAngle), Math.cos(deltaAngle));

//   cameraRig.rotation.y += deltaAngle * rotSpeed * delta;
// }

let camVelocity = new THREE.Vector3();

export function updateCamera(player, velocity, cameraRig, delta, camera) {

  const rotSpeed = 10;
  
  // 🎯 Target position
  const targetPos = player.position.clone().add(new THREE.Vector3(0, 2, 0));

  // ✅ add anticipation HERE
  targetPos.add(velocity.clone().multiplyScalar(0.1));

  // const vel = velocity.clone();
  // vel.y = 0.2;

  // targetPos.add(vel.multiplyScalar(0.1));


  const speed = velocity.length();
  const zoomOut = Math.min(speed * 0.05, 2);

  targetPos.add(new THREE.Vector3(0, 0, zoomOut));

  // 🎢 SPRING PHYSICS
  const stiffness = 80;
  const damping = 12;
  
  const displacement = targetPos.clone().sub(cameraRig.position);
  const springForce = displacement.multiplyScalar(stiffness);
  
  camVelocity.add(springForce.multiplyScalar(delta));
  camVelocity.multiplyScalar(1 - damping * delta);

  cameraRig.position.add(camVelocity.clone().multiplyScalar(delta));

  // 🧭 Direction
  const moveDir = velocity.clone();
  moveDir.y = 0;

  if (moveDir.length() === 0) {
    moveDir.set(0, 0, -1).applyQuaternion(player.quaternion);
  } else {
    moveDir.normalize();
  }

  const angle = Math.atan2(-moveDir.x, -moveDir.z);
  
  let deltaAngle = angle - cameraRig.rotation.y;
  deltaAngle = Math.atan2(Math.sin(deltaAngle), Math.cos(deltaAngle));

  cameraRig.rotation.y += deltaAngle * rotSpeed * delta;

  // subtle camera tilt (based on sideways movement)
  const side = new THREE.Vector3(1, 0, 0).applyQuaternion(player.quaternion);
  const sideAmount = velocity.dot(side);
  
  // smooth tilt
  camera.rotation.z += (-sideAmount * 0.01 - camera.rotation.z) * 1 * delta;
  
}

console.log(`/:`);