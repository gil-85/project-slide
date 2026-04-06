//import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

import { THREE } from '../main.js';
console.log(THREE);
export function createPlayer() {
  console.log("Player created");
}

///////////////////// SCENE

const geoPlayer= new THREE.SphereGeometry(1, 32, 32);
const matPlayer= new THREE.MeshBasicMaterial({ color: 0xff88ff });
const player = new THREE.Group();
const playerBody = new THREE.Mesh(geoPlayer, matPlayer);
player.add(playerBody);
scene.add(player); 

///////////////////// CAM

///////////////////// SIZE
const width = window.innerWidth;
const height = window.innerHeight;
//////////////////////////////////////////
const floorSize = 720;
// cam.rotation.set(-.2, 0, 0);
// cam.position.set(0, 4, 20);

// cam.position.set(0, 200, 0);
// cam.rotation.set(-1.58, 0, 0);

// cam.position.set(0, -2.5, 0);
// cam.rotation.set(0, 0, 0);

/////////////////  GEO & MAT  /////////////////////////////

// const matShadow= new THREE.MeshBasicMaterial({
//   color: 0x000000, 
//   transparent: true,
//    opacity: 0.3
// });
// //////////////////////////////////////////   

// /////////////////////    
// const geoFloor= new THREE.BoxGeometry(floorSize, 0, floorSize);
// const matFloor = new THREE.MeshBasicMaterial({
//       map: makeGrid(['#334', '#556'], 20, 20, true)});
// const geoRow= new THREE.BoxGeometry(1, 28, 1);
// ////////////////////////////////////////////////////////

// //////////  //// PLAYER /// //////////
 
// const drag = new THREE.Group();

// playerBody.scale.set(1, 1, 4);
// const playerShadow = new THREE.Mesh(geoPlayer, matShadow);
// playerShadow.position.set(0,-.5, 0);

// playerBody.add(playerShadow); 

// player.add(drag);
 //player.add(cam);
// player.position.set(0, .5, 0);
// ////////////////////////////////////////


// //////////////////////////////////////////////////////////

// /////// FLOORS //////
// const arrFloor= [];
// const arrRow= [];
// let count= 0;

//   for(let z= -1; z< 2; z++){
//     for(let x= -1; x< 2; x++){
//       arrFloor[count]= new THREE.Mesh(geoFloor, matFloor);
//       arrFloor[count].position.set(floorSize*x, 0, floorSize*z);
      
//       for(let rx= -1; rx< 2; rx++){
//         for(let rz= -1; rz< 2; rz++){
          
//          // const place= new THREE.Mesh(geoPlace, matPlace);
//           const place= new THREE.Group;
//           place.position.set(rx*(floorSize/ 3), 1, rz*(floorSize/ 3));
//           arrFloor[count].add(place);
//           //arrPlace.push(place);
          
//         const matRow= new THREE.MeshBasicMaterial({
//          map: makeTexture([arrClr.c_10, arrClr.c_0], 4, 'y', false),});
          
//           const row= new THREE.Mesh(geoRow, matRow);
//           row.position.set(0, 13.5, 0);
//           place.add(row);
//           arrRow.push(row);
//         }
//       }
//       randomiseRows(count);
//       scene.add(arrFloor[count]);
    
//       count++;
//     }
//   }
 
//   // MAKE THE ROWS AT POS OR AHEAD OF PLAYER DISAPEAR FOR START
//   arrFloor[1].children[3].children[0].scale.set(0, 0, 0);
//   arrFloor[1].children[4].children[0].scale.set(0, 0, 0);
//   arrFloor[1].children[5].children[0].scale.set(0, 0, 0);
//   arrFloor[4].children[3].children[0].scale.set(0, 0, 0);
//   arrFloor[4].children[4].children[0].scale.set(0, 0, 0);
  
// function randomiseRows(floor){
//  for(let i= 0; i< arrFloor[floor].children.length; i++){
//     let place= floorSize/3;
//     let randScaleX = Math.floor(Math.random() * (1, place/2)+1);
//     let randScaleZ = Math.floor(Math.random() * (1, place/2)+1);
//     arrFloor[floor].children[i].children[0].scale.set(randScaleX, 1, randScaleZ);
//  }
// }
// ///////////////////////////////////////////////////////////

 
 
 
 
 
 

///////////////////////////////////////////////////////////
/* const arrObj= [];
 
  for(let j= 0; j< 0; j++){
  
  let randGeoMat = Math.floor(Math.random()* (0, 2)+ 0); 
  if(randGeoMat === 0){
    geo = new THREE.SphereGeometry(1, 32, 32);
    mat = new THREE.MeshBasicMaterial({
    map: makeTexture([arrClr.c_10, arrClr.c_5, arrClr.c_0], 1, 'y', true),
  });
  } 
  else{
    geo= new THREE.BoxGeometry(.5, .5, .5);
    mat = new THREE.MeshBasicMaterial({
    map: makeTexture([arrClr.c_10, arrClr.c_3, arrClr.c_0], 1, 'y', true),
  });
  } 
  
  let randPosX = Math.floor(Math.random()* (0, 101) -50); 
  let randPosZ = Math.floor(Math.random()* (0, 101) -50); 
  
  const obj= new THREE.Mesh(geo, mat);
  obj.position.set(randPosX, 2, randPosZ);
  scene.add(obj);
  arrObj.push(obj);
  
  const objCollider = new THREE.Mesh(geo, colliderMat);
  objCollider.position.copy(obj.position);
  scene.add(objCollider);

  }
  
  */
  
  
  
  
  
  
  
  

  
  
  
  
  
  // arrFloor[0].position.set(-floorSize, 0, -floorSize);
  // arrFloor[1].position.set(0, 0, -floorSize);
  // arrFloor[2].position.set(floorSize, 0, -floorSize);
  // arrFloor[3].position.set(-floorSize ,0, 0);
  // arrFloor[4].position.set(0, 0, 0);
  // arrFloor[5].position.set(floorSize, 0, 0);
  // arrFloor[6].position.set(-floorSize, 0, floorSize);
  // arrFloor[7].position.set(0, 0, floorSize);
  // arrFloor[8].position.set(floorSize, 0, floorSize); 
  
  ///////////////////////////////////////////////////////////
  
 /* 
  //////////  ///// OBJECTS ///// //////////
const arrObj= [];

for(let i= 0; i< 10; i++){
  
  let randGeoMat = Math.floor(Math.random()* (0, 2)+ 0); 
  if(randGeoMat === 0){
    geo = new THREE.SphereGeometry(.5, 32, 32);
    mat = new THREE.MeshBasicMaterial({
    map: makeTexture([arrClr.c_10, arrClr.c_5, arrClr.c_0], 1, 'y', true),
  });
  } 
  else{
    geo= new THREE.BoxGeometry(1, 1, 1);
    mat = new THREE.MeshBasicMaterial({
    map: makeTexture([arrClr.c_10, arrClr.c_3, arrClr.c_0], 1, 'y', true),
  });
  } 
  
  let randPosX = Math.floor(Math.random()* (0, 101) -50); 
  let randPosZ = Math.floor(Math.random()* (0, 101) -50); 
  
  const obj= new THREE.Mesh(geo, mat);
  obj.position.set(randPosX, 2, randPosZ);
// scene.add(obj);
  arrObj.push(obj);

  const objCollider = new THREE.Mesh(geo, colliderMat);
  objCollider.position.copy(obj.position);
  scene.add(objCollider);
  
}*/
////////////////////////////////////////////////////
  
  //////////  ///// floorS ///// //////////
// geo= new THREE.CircleGeometry(57, 6);
// mat= new THREE.MeshBasicMaterial({
//   map: makeGrid(['#445', '#556'], 2, 2, true)
// });
// const arrFloor = [];
// let floorCount = 0;
// for (let i = 0; i < 12; i++) {
//   mat= new THREE.MeshBasicMaterial({
//     map: makeGrid(['#445', '#556'], 2, 2, true)
//   });
//   arrFloor[floorCount] = new THREE.Mesh(geo, mat);
//   arrFloor[floorCount].rotation.x = -Math.PI / 2;
//   arrFloor[floorCount].rotation.z = -Math.PI / 2;
//   arrFloor[floorCount].scale.set(1.15, 1, 1);
//   scene.add(arrFloor[floorCount]);
//   floorCount++;
// }
// //console.log(arrFloor[0]);
// //arrFloor[2].material.color.set(0xff00ff);
//////////////////////////////////////////////////////