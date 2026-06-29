import * as THREE from "three";

export function createStarLayers() {
  const group = new THREE.Group();

  [
    { count: 1100, radius: 54, size: 0.014, opacity: 0.72 },
    { count: 480, radius: 34, size: 0.024, opacity: 0.7 },
    { count: 140, radius: 21, size: 0.046, opacity: 0.58 },
    { count: 28, radius: 18, size: 0.09, opacity: 0.72 }
  ].forEach((layer) => {
    const positions = new Float32Array(layer.count * 3);
    for (let i = 0; i < layer.count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * layer.radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * layer.radius * 0.65;
      positions[i * 3 + 2] = -8 - Math.random() * layer.radius;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        color: layer.size > 0.08 ? 0x9fdcff : 0xd9efff,
        size: layer.size,
        transparent: true,
        opacity: layer.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    points.userData.drift = 0.000018 + Math.random() * 0.000032;
    points.userData.depth = layer.radius / 54;
    group.add(points);
  });

  return group;
}
