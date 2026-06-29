import * as THREE from "three";

export function createAtmosphereShell(radius, options = {}) {
  const {
    color = 0x7ed7ff,
    intensity = 1.0,
    scale = 1.035,
    opacity = 0.58
  } = options;

  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(color) },
      intensity: { value: intensity },
      opacity: { value: opacity }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      uniform float intensity;
      uniform float opacity;
      varying vec3 vNormal;
      varying vec3 vViewPosition;

      void main() {
        vec3 viewDir = normalize(vViewPosition);
        float rim = 1.0 - max(dot(vNormal, viewDir), 0.0);
        float glow = pow(rim, 2.25) * intensity;
        gl_FragColor = vec4(glowColor, glow * opacity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide
  });

  return new THREE.Mesh(new THREE.SphereGeometry(radius * scale, 96, 48), material);
}

