import * as THREE from "three";

export function makeAtmosphere(radius, isHorizon = false) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius * (isHorizon ? 1.018 : 1.08), 64, 36),
    new THREE.MeshBasicMaterial({
      color: 0x8ecbff,
      transparent: true,
      opacity: isHorizon ? 0.09 : 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
}

export function makeSaturnRings(radius) {
  const geometry = new THREE.RingGeometry(radius * 1.35, radius * 2.1, 96);
  const material = new THREE.MeshBasicMaterial({
    color: 0xd7d4c5,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.5,
    depthWrite: false
  });
  const rings = new THREE.Mesh(geometry, material);
  rings.rotation.x = Math.PI * 0.58;
  return rings;
}

export function makePlume(radius) {
  const count = 90;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const spread = i / count;
    positions[i * 3] = (Math.random() - 0.5) * spread * 0.45;
    positions[i * 3 + 1] = -radius * 0.78 - spread * 1.4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.45;
    colors[i * 3] = 0.7;
    colors[i * 3 + 1] = 0.9;
    colors[i * 3 + 2] = 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
}

export function makeTargetHalo(radius) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.13, 48, 32),
    new THREE.MeshBasicMaterial({
      color: 0xbfe9ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
}
