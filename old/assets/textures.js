const arrClr = {
  'c_0' : '#000000',
  'c_1' : '#ff0000',
  'c_2' : '#ff8800',
  'c_3' : '#ffff00',
  'c_4' : '#88ff00',
  'c_5' : '#00ff00',
  'c_6' : '#00ff88',
  'c_7' : '#0000ff',
  'c_8' : '#8800ff',
  'c_9' : '#ff00ff',
  'c_10' : '#ffffff',
};

function makeTexture(clr, repeat, direction, gradient= false){
   
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  
  if ( ! gradient) texture.magFilter = THREE.NearestFilter;
  
  if (direction === 'x') {
    canvas.width = clr.length;
    canvas.height = 1;
    
    clr.forEach((color, index) => {
      context.fillStyle = color;
      context.fillRect(index, 0, 1, canvas.width);
    });
    texture.repeat.set(repeat, 1);
  }
  
  if (direction === 'y') {
    canvas.width = 1;
    canvas.height = clr.length;
    
    clr.forEach((color, index) => {
      context.fillStyle = color;
      context.fillRect(0, index, canvas.height, 1);
    });
    texture.repeat.set(1, repeat);
  }
  
  return texture;
}




function makeGrid(clr, repeatX, repeatY , gradient= false){
  
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  
  if ( ! gradient) texture.magFilter = THREE.NearestFilter;

  canvas.width = clr.length * 2;
  canvas.height = clr.length * 2;

  // Draw alternating colors to create a chessboard pattern
  clr.forEach((color, index) => {
    for (let i = 0; i < clr.length; i++) {
      context.fillStyle = (index + i) % 2 === 0 ? clr[0] : clr[1];
      context.fillRect(index * 2, i * 2, 2, 2);
    }
  });

    texture.repeat.set(repeatX, repeatY);
  return texture;
}

//scene.background = new THREE.Color(arrClr.c_0);



// // cube2
// const cube2Geometry = new THREE.BoxGeometry(2, 2, 2);
// const cube2Material = new THREE.MeshBasicMaterial({
//     map: makeTexture([arrClr.c_1, arrClr.c_2, arrClr.c_3 ,arrClr.c_4, arrClr.c_5, arrClr.c_6, arrClr.c_7 ,arrClr.c_8,arrClr.c_9], 1, 'x'),
//     wireframe: false,
// });
// const cube2 = new THREE.Mesh(cube2Geometry, cube2Material);
// cube2.position.set(0, 5, -50);
