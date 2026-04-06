import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

export function createBackground() {
  const geometry = new THREE.BoxGeometry(500, 500, 500);

  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, // 👈 important (we are inside the box)

    uniforms: {
      topColor: { value: new THREE.Color(0x020c2a) },    
      bottomColor: { value: new THREE.Color(0x0a2aa2 ) },  
    },

    vertexShader: `
      varying vec3 vPosition;

      void main() {
        vPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,

    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      varying vec3 vPosition;

      void main() {
        float h = normalize(vPosition).y * 0.5 + 0.5;
        vec3 color = mix(bottomColor, topColor, h);
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });

  const sky = new THREE.Mesh(geometry, material);
  return sky;
}