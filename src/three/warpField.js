import * as THREE from "three";

function createWarpTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  const center = canvas.width / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = "round";
  for (let i = 0; i < 96; i += 1) {
    const angle = (i / 96) * Math.PI * 2 + (Math.random() - 0.5) * 0.025;
    const inner = 18 + Math.random() * 72;
    const outer = 315 + Math.random() * 185;
    const alpha = 0.42 + Math.random() * 0.38;
    ctx.strokeStyle = `rgba(210, 242, 255, ${alpha})`;
    ctx.lineWidth = 1.6 + Math.random() * 4.2;
    ctx.beginPath();
    ctx.moveTo(center + Math.cos(angle) * inner, center + Math.sin(angle) * inner);
    ctx.lineTo(center + Math.cos(angle) * outer, center + Math.sin(angle) * outer);
    ctx.stroke();
  }

  const glow = ctx.createRadialGradient(center, center, 0, center, center, center * 0.78);
  glow.addColorStop(0, "rgba(240, 252, 255, 0.58)");
  glow.addColorStop(0.26, "rgba(133, 213, 255, 0.22)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createWarpField() {
  const group = new THREE.Group();
  const streakCount = 220;
  const positions = new Float32Array(streakCount * 2 * 3);
  const seeds = [];

  for (let i = 0; i < streakCount; i += 1) {
    seeds.push({
      angle: Math.random() * Math.PI * 2,
      radius: Math.random() * 1.25,
      speed: 0.012 + Math.random() * 0.026,
      length: 0.22 + Math.random() * 0.68,
      yScale: 0.74 + Math.random() * 0.34
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.LineBasicMaterial({
    color: 0xcdefff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    fog: false
  });

  const lines = new THREE.LineSegments(geometry, material);
  lines.position.z = -6.2;
  lines.renderOrder = 20;
  lines.visible = false;
  lines.frustumCulled = false;
  group.add(lines);

  const tunnelMaterial = new THREE.MeshBasicMaterial({
    map: createWarpTexture(),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    fog: false
  });

  const tunnel = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 6.1), tunnelMaterial);
  tunnel.position.z = -6.35;
  tunnel.renderOrder = 19;
  tunnel.visible = false;
  tunnel.frustumCulled = false;
  group.add(tunnel);

  const ribbonMaterial = new THREE.MeshBasicMaterial({
    color: 0xe3f8ff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    fog: false,
    side: THREE.DoubleSide
  });
  const ribbonGeometry = new THREE.PlaneGeometry(1, 1);
  const ribbons = [];
  for (let i = 0; i < 72; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const ribbon = new THREE.Mesh(ribbonGeometry, ribbonMaterial);
    ribbon.userData.angle = angle;
    ribbon.userData.radius = 0.08 + Math.random() * 1.65;
    ribbon.userData.speed = 0.018 + Math.random() * 0.038;
    ribbon.userData.length = 0.34 + Math.random() * 0.72;
    ribbon.userData.width = 0.018 + Math.random() * 0.036;
    ribbon.position.z = -5.85;
    ribbon.renderOrder = 22;
    ribbon.frustumCulled = false;
    ribbons.push(ribbon);
    group.add(ribbon);
  }

  function update(intensity = 0) {
    const eased = Math.max(0, Math.min(1, intensity));
    group.visible = eased > 0.015;
    lines.visible = group.visible;
    tunnel.visible = group.visible;
    ribbons.forEach((ribbon) => {
      ribbon.visible = group.visible;
    });
    material.opacity = eased * 0.92;
    tunnelMaterial.opacity = eased;
    ribbonMaterial.opacity = eased * 0.82;
    tunnel.rotation.z += 0.018 + eased * 0.045;
    tunnel.scale.setScalar(0.88 + eased * 0.34);

    if (!group.visible) return;

    for (let i = 0; i < streakCount; i += 1) {
      const seed = seeds[i];
      seed.radius += seed.speed * (0.35 + eased * 4.8);
      if (seed.radius > 2.7) {
        seed.radius = 0.08 + Math.random() * 0.18;
        seed.angle = Math.random() * Math.PI * 2;
      }

      const length = seed.length * (0.65 + eased * 3.8);
      const startRadius = seed.radius;
      const endRadius = seed.radius + length;
      const cos = Math.cos(seed.angle);
      const sin = Math.sin(seed.angle) * seed.yScale;
      const base = i * 6;

      positions[base] = cos * startRadius * 2.25;
      positions[base + 1] = sin * startRadius * 1.72;
      positions[base + 2] = 0;
      positions[base + 3] = cos * endRadius * 2.25;
      positions[base + 4] = sin * endRadius * 1.72;
      positions[base + 5] = -0.18 - eased * 0.72;
    }

    ribbons.forEach((ribbon) => {
      const data = ribbon.userData;
      data.radius += data.speed * (0.2 + eased * 6.2);
      if (data.radius > 2.9) {
        data.radius = 0.06 + Math.random() * 0.18;
        data.angle = Math.random() * Math.PI * 2;
      }

      const length = data.length * (0.8 + eased * 3.2);
      const xScale = 2.28;
      const yScale = 1.72;
      const centerRadius = data.radius + length * 0.5;
      ribbon.position.x = Math.cos(data.angle) * centerRadius * xScale;
      ribbon.position.y = Math.sin(data.angle) * centerRadius * yScale;
      ribbon.rotation.z = data.angle;
      ribbon.scale.set(length * xScale, data.width * (1 + eased * 1.8), 1);
    });

    geometry.attributes.position.needsUpdate = true;
  }

  group.visible = false;

  return { object: group, update };
}
