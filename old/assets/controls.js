const btnCtrl = document.querySelectorAll('.btns-ctrl');
let direction = 0;
let speed= 2;
let rotSpeed= .01;
let isHovering= false;
let switchingMode= false;
let dragPower= 1;
let angularDragPower= 1; // test 
let inRot= false; // calls to dragManager() or not
let inAngularDrag= false;

btnCtrl.forEach(btn=>{
  btn.addEventListener(`touchstart`, e=> {
    direction = parseInt(e.target.value);
   // if(isHovering){
      inAngularDrag= false;
      angularDragPower= 1;
  //  }
  })
})

btnCtrl.forEach(btn=>{
  btn.addEventListener(`touchend`, e=> {
    if(isHovering){
      if( ! inAngularDrag){
        inAngularDrag= true;
        angularDrag();
      }
    }else direction= 0;
  })
})


const btnView = document.querySelector('#btn-view');
let view= 1;
btnView.addEventListener('click', ()=>{
  switch(view){
    case 0: 
      view= 1; 
      cam.rotation.set(-.2, 0, 0);
      cam.position.set(0, 4, 20);
    break;
    case 1: 
      view= 2;
      cam.rotation.set(0, 0, 0);
      cam.position.set(0, 0, 0);
    break;
    case 2: 
      view= 0;
      cam.rotation.set(-1.58, 0, 0);
      cam.position.set(0, 200, 0);
    break;
  }
})

const btnMode = document.querySelector('#btn-mode');

btnMode.addEventListener('click', ()=>{
  switch(isHovering){
    case false:
      if( ! switchingMode){
        switchingMode= true;
        isHovering= true;
        rotSpeed= .03;
        speed = 4;
        changeMode(.1);
      }
    break;
    case true: 
      if( ! switchingMode){
        switchingMode= true;
        changeMode(-.1);
      }
    break;
  }
})

function angularDrag(){
  if(inAngularDrag){
    setTimeout(() => {
      angularDragPower-= .1;
      if(angularDragPower< -.01){
        angularDragPower= 1;
        inAngularDrag= false;
        direction= 0;
      }
      else angularDrag();
    }, 42); 
  }
}

function changeMode(liftSpeed){
  setTimeout(() => {

    player.position.y+= liftSpeed;
    playerShadow.position.y-=liftSpeed;
    playerShadow.scale.x+= liftSpeed/10;
    playerShadow.scale.z+= liftSpeed/10;
    matShadow.opacity-= liftSpeed/40;
    
    if(player.position.y<= .5){
      player.position.y= .5;
      playerShadow.position.y= -.5;
      
      rotSpeed= .01;
      speed= 2;
      switchingMode= false;
      isHovering= false;
    } 
    else if(player.position.y>= 6){
      player.position.y= 6
      playerShadow.position.y= -6;
      
      switchingMode= false;
    }
    else changeMode(liftSpeed);
      
  }, 28);
}
