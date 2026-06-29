import * as THREE from "three";

export function createMoonMaterial(color = "#c7c9ce") {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.86,
    metalness: 0.02,
    emissive: 0x111820,
    emissiveIntensity: 0.04
  });
}

