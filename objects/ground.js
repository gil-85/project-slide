import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128/build/three.module.js';

export function createGround() {
  const geometry = new THREE.PlaneGeometry(200, 200, 1, 1);

  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,

    uniforms: {
      colorNear: { value: new THREE.Color(0x222222) }, // near (dark)
      colorFar: { value: new THREE.Color(0x88ccff) },  // far (light)
    },

    vertexShader: `
      varying vec3 vWorldPosition;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
   fragmentShader: `
      uniform vec3 colorNear;
      uniform vec3 colorFar;

      varying vec3 vWorldPosition;

      void main() {

         // distance-based gradient
         float dist = length(vWorldPosition.xz) / 100.0;
         dist = clamp(dist, 0.0, 1.0);

         // grid lines

         float lineX = abs(fract(vWorldPosition.x * 0.5) - 0.5);
         float lineZ = abs(fract(vWorldPosition.z * 0.5) - 0.5);

         float grid = step(0.48, max(lineX, lineZ));

         vec3 baseColor = mix(colorNear, colorFar, dist);
         vec3 color = baseColor + grid * 0.2;

         gl_FragColor = vec4(color, 1.0);
      }
`,
  });


  const ground = new THREE.Mesh(geometry, material);

  // ✅ Rotate to make it horizontal
  ground.rotation.x = -Math.PI / 2;

 

  return ground;
}