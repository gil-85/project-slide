function ctrl() {

 player.rotation.y+= direction* rotSpeed* angularDragPower;
 
    const deltaMove= new THREE.Vector3(0, 0, -speed).applyEuler(drag.rotation);
 
  player.position.add(deltaMove);
  
    if(isHovering)
    drag.rotation.y-= direction* rotSpeed* dragPower;
    
   if(direction!== 0 && ! inRot){
      dragPower/= 1.1;
      dragManager();
   } 
}

function dragManager(){

  inRot= true;
    setTimeout(() => {
      if(dragPower < 1 && dragPower > .5){
        dragPower/= 1.1;
        dragManager();
      } 
      else{
        dragPower= 1; 
        if(drag.rotation.y< player.rotation.y)
          drag.rotation.y+= .05;
        
        if(drag.rotation.y> player.rotation.y)
          drag.rotation.y-= .05;
        
        if(drag.rotation.y- player.rotation.y < -.1 || drag.rotation.y- player.rotation.y > .1)
            dragManager();
        else{
          inRot= false; 
          drag.rotation.y= player.rotation.y;
        } 
      } 
      infos.innerHTML= `DRAG POWER: ${dragPower.toFixed(4)}`;
    }, 21);
}

let collided= false;
let collision= 0;
function collide(){
  const playerCol = new THREE.Box3().setFromObject(player);
  for (let i = 0; i < arrRow.length; i++) {
   const rowCol = new THREE.Box3().setFromObject(arrRow[i]);
   
    if (playerCol.intersectsBox(rowCol)) {
     if( ! collided){
        collision++;
        playerBody.material.color.set(0xff4400);
        infos.innerHTML= `COUNTER: ${collision}`;
        setTimeout(() => {
          playerBody.material.color.set(0x88aaff);
          collided = false;
        }, 2000);
      } 
      collided= true;
    }
  }
}

// globals 4 logging()
let reminder_X= 0; 
let reminder_Z= 0;
let _scale_X= 0;
let _scale_Z= 0;

let trigger= floorSize*1;

function floorSetPos(){
  let px= parseInt(player.position.x);
  let pz= parseInt(player.position.z);

  reminder_X= px% floorSize; reminder_X= parseInt(reminder_X);
  reminder_Z= pz% floorSize; reminder_Z= parseInt(reminder_Z);
  
  _scale_X= px- reminder_X; _scale_X= parseInt(_scale_X);
  _scale_Z= pz- reminder_Z; _scale_Z= parseInt(_scale_Z);
  
  for (let i = 0; i < 9; i++) {
    
    if(arrFloor[i].position.x < _scale_X -trigger){
      arrFloor[i].position.x = _scale_X +floorSize;
      randomiseRows(i);
    }
      
    if(arrFloor[i].position.x > _scale_X +trigger){
      arrFloor[i].position.x = _scale_X -floorSize;
      randomiseRows(i);
    } 
    
    if(arrFloor[i].position.z < _scale_Z -trigger){
      arrFloor[i].position.z = _scale_Z +floorSize;
     randomiseRows(i);
    } 
    
    if(arrFloor[i].position.z > _scale_Z +trigger){
      arrFloor[i].position.z = _scale_Z -floorSize;
      randomiseRows(i);
    } 
  }
}

// function randomiseRows(floor){
// for(let i= 0; i< arrFloor[floor].children.length; i++){
//     let place= floorSize/3;
//     let randScaleX = Math.floor(Math.random() * (1, place/2)+1);
//     let randScaleZ = Math.floor(Math.random() * (1, place/2)+1);
//     arrFloor[floor].children[i].children[0].scale.set(randScaleX, 1, randScaleZ);
// }
// }


function logging(){
  log.innerHTML= `
  POS X: ${player.position.x.toFixed(2)}<br>
  POS Y: ${player.position.y.toFixed(2)}<br>
  POS Z: ${player.position.z.toFixed(2)}<hr>
  ROT X: ${player.rotation.x.toFixed(2)}<br>
  ROT Y: ${player.rotation.y.toFixed(2)}<br>
  ROT Z: ${player.rotation.z.toFixed(2)}<br>
  <hr>
  SHADOW POS Y:${playerShadow.position.y.toFixed(2)}<br>
  SHADOW SCALE X: ${playerShadow.scale.x.toFixed(2)}<br>
  SHADOW SCALE Z: ${playerShadow.scale.z.toFixed(2)}<br>
  SHADOW OPACITY: ${matShadow.opacity.toFixed(2)}<br>
  ANG_DRAG: ${angularDragPower}<br>
  <br><br><hr><br><br>
  reminder_X: ${reminder_X}<br>
  reminder_Z: ${reminder_Z}<br>
  _scale_X: ${_scale_X}<br>
  _scale_Z: ${_scale_Z}<br>
  <br><br><hr><br><br>
  <br><br><hr><br><br>
`;
}