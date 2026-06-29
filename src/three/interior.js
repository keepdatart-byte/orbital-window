import * as THREE from "three";

function makePanel(width, height, depth, material) {
  return new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
}

function makeLine(start, end, material) {
  const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
  return new THREE.Line(geometry, material);
}

export function createSpacecraftInterior() {
  const group = new THREE.Group();
  group.name = "SpacecraftInterior";

  const metal = new THREE.MeshStandardMaterial({
    color: 0x07111c,
    roughness: 0.78,
    metalness: 0.46,
    emissive: 0x02070c,
    emissiveIntensity: 0.12
  });

  const bevelMetal = new THREE.MeshStandardMaterial({
    color: 0x0a1825,
    roughness: 0.64,
    metalness: 0.62,
    emissive: 0x061625,
    emissiveIntensity: 0.18
  });

  const glow = new THREE.MeshBasicMaterial({
    color: 0x6bcfff,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x7fcfff,
    transparent: true,
    opacity: 0.16
  });

  const shadowMaterial = new THREE.MeshBasicMaterial({
    color: 0x02060b,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });

  const floor = makePanel(8.4, 0.08, 5.8, metal);
  floor.position.set(0, -2.72, -4.6);
  floor.rotation.x = -0.2;
  group.add(floor);

  for (let i = -2; i <= 2; i += 1) {
    const floorPlate = makePanel(1.05, 0.035, 2.15, bevelMetal);
    floorPlate.position.set(i * 1.08, -2.64, -3.8 - Math.abs(i) * 0.16);
    floorPlate.rotation.x = -0.2;
    group.add(floorPlate);
  }

  const ceiling = makePanel(8.8, 0.08, 4.4, metal);
  ceiling.position.set(0, 2.66, -4.9);
  ceiling.rotation.x = 0.18;
  group.add(ceiling);

  const leftWall = makePanel(0.12, 5.2, 5.4, metal);
  leftWall.position.set(-4.35, 0, -4.8);
  leftWall.rotation.y = -0.2;
  group.add(leftWall);

  const rightWall = makePanel(0.12, 5.2, 5.4, metal);
  rightWall.position.set(4.35, 0, -4.8);
  rightWall.rotation.y = 0.2;
  group.add(rightWall);

  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 4; i += 1) {
      const panel = makePanel(0.08, 0.82, 0.72, bevelMetal);
      panel.position.set(side * 4.05, 1.42 - i * 0.92, -3.25 - i * 0.2);
      panel.rotation.y = side < 0 ? -0.26 : 0.26;
      group.add(panel);

      const crease = makePanel(0.02, 0.9, 0.02, glow);
      crease.position.set(side * 4.0, 1.42 - i * 0.92, -2.85 - i * 0.2);
      crease.rotation.y = side < 0 ? -0.26 : 0.26;
      group.add(crease);
    }
  }

  const backRimOuter = new THREE.Mesh(
    new THREE.TorusGeometry(3.08, 0.08, 12, 160),
    bevelMetal
  );
  backRimOuter.position.set(0, 0, -5.72);
  group.add(backRimOuter);

  const backRimInner = new THREE.Mesh(
    new THREE.TorusGeometry(2.68, 0.045, 10, 160),
    bevelMetal
  );
  backRimInner.position.set(0, 0, -5.62);
  group.add(backRimInner);

  const innerShadow = new THREE.Mesh(
    new THREE.TorusGeometry(2.42, 0.11, 10, 160),
    shadowMaterial
  );
  innerShadow.position.set(0, 0, -5.45);
  group.add(innerShadow);

  const glassRim = new THREE.Mesh(
    new THREE.TorusGeometry(2.82, 0.018, 8, 160),
    glow
  );
  glassRim.position.set(0, 0, -5.54);
  group.add(glassRim);

  const ribs = 14;
  for (let i = 0; i < ribs; i += 1) {
    const angle = (i / ribs) * Math.PI * 2;
    const inner = new THREE.Vector3(Math.cos(angle) * 2.58, Math.sin(angle) * 2.58, -5.5);
    const outer = new THREE.Vector3(Math.cos(angle) * 3.22, Math.sin(angle) * 3.22, -5.7);
    group.add(makeLine(inner, outer, lineMaterial));
  }

  for (let i = -3; i <= 3; i += 1) {
    const x = i * 1.02;
    const deckLine = makeLine(
      new THREE.Vector3(x * 0.52, -2.66, -2.15),
      new THREE.Vector3(x, -2.66, -7.05),
      lineMaterial
    );
    group.add(deckLine);
  }

  for (let i = 0; i < 4; i += 1) {
    const z = -2.8 - i * 0.95;
    const width = 2.4 + i * 1.1;
    group.add(makeLine(
      new THREE.Vector3(-width, -2.62, z),
      new THREE.Vector3(width, -2.62, z),
      lineMaterial
    ));
  }

  [
    [-3.85, 1.34, -3.3],
    [3.85, 1.34, -3.3],
    [-3.8, -1.25, -3.0],
    [3.8, -1.25, -3.0]
  ].forEach(([x, y, z]) => {
    const lamp = makePanel(0.46, 0.08, 0.74, glow);
    lamp.position.set(x, y, z);
    lamp.rotation.y = x < 0 ? -0.28 : 0.28;
    lamp.rotation.z = Math.PI * 0.5;
    group.add(lamp);
  });

  const earthBounce = new THREE.PointLight(0x62c9ff, 1.7, 7);
  earthBounce.position.set(0, -1.9, -2.2);
  group.add(earthBounce);

  function update(mouseTarget) {
    group.rotation.y += (mouseTarget.x * 0.018 - group.rotation.y) * 0.035;
    group.rotation.x += (mouseTarget.y * 0.012 - group.rotation.x) * 0.035;
  }

  return { root: group, update };
}
