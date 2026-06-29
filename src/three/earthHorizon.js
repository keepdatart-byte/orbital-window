import * as THREE from "three";
import { makeTargetHalo } from "./effects.js";
import { publicAsset } from "../utils/assets.js";

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function createEarthSurfaceTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const horizonY = 318;

  function paintBase(sourceImage) {
    const random = createSeededRandom(12061968);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const curve = new Path2D();
    curve.moveTo(-420, canvas.height + 90);
    curve.lineTo(-420, horizonY + 178);
    curve.quadraticCurveTo(canvas.width * 0.5, horizonY - 118, canvas.width + 420, horizonY + 182);
    curve.lineTo(canvas.width + 420, canvas.height + 90);
    curve.closePath();

    ctx.save();
    ctx.clip(curve);

    const ocean = ctx.createLinearGradient(0, horizonY, 0, canvas.height);
    ocean.addColorStop(0, "#9beaff");
    ocean.addColorStop(0.1, "#5bb7e2");
    ocean.addColorStop(0.34, "#1d6fa8");
    ocean.addColorStop(0.66, "#09335d");
    ocean.addColorStop(1, "#010712");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalAlpha = 0.18;
    for (let i = 0; i < 58; i += 1) {
      const x = random() * canvas.width;
      const y = horizonY + 72 + random() * 520;
      const rx = 60 + random() * 250;
      const ry = 12 + random() * 54;
      ctx.fillStyle = random() > 0.5 ? "#4b8b78" : "#78966e";
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (random() - 0.5) * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    if (sourceImage) {
      ctx.globalAlpha = 0.42;
      ctx.globalCompositeOperation = "soft-light";
      ctx.drawImage(
        sourceImage,
        sourceImage.width * 0.42,
        sourceImage.height * 0.2,
        sourceImage.width * 0.46,
        sourceImage.height * 0.42,
        0,
        horizonY + 48,
        canvas.width,
        canvas.height * 0.58
      );
      ctx.globalCompositeOperation = "source-over";
    }

    ctx.globalAlpha = 0.42;
    ctx.fillStyle = "#ffc577";
    for (let i = 0; i < 300; i += 1) {
      const x = canvas.width * (0.12 + random() * 0.72);
      const y = horizonY + 330 + random() * 470;
      ctx.fillRect(x, y, 0.5 + random() * 1.2, 0.5 + random() * 1.1);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "screen";
    const earthLight = ctx.createLinearGradient(0, horizonY, 0, canvas.height);
    earthLight.addColorStop(0, "rgba(145, 231, 255, 0.44)");
    earthLight.addColorStop(0.28, "rgba(47, 142, 218, 0.2)");
    earthLight.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = earthLight;
    ctx.fillRect(0, horizonY, canvas.width, canvas.height - horizonY);
    ctx.globalCompositeOperation = "source-over";

    ctx.globalAlpha = 1;
    const shade = ctx.createLinearGradient(0, horizonY, 0, canvas.height);
    shade.addColorStop(0, "rgba(255,255,255,0)");
    shade.addColorStop(0.32, "rgba(2,14,28,0.08)");
    shade.addColorStop(0.72, "rgba(1,6,14,0.38)");
    shade.addColorStop(1, "rgba(0,0,0,0.82)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  paintBase();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const nasaImage = new Image();
  nasaImage.onload = () => {
    paintBase(nasaImage);
    texture.needsUpdate = true;
  };
  nasaImage.src = publicAsset("/textures/nasa-earth-july-5400.jpg");

  return texture;
}

function createCloudTexture() {
  const random = createSeededRandom(30011986);
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const horizonY = 318;

  function makeHorizonMask() {
    const curve = new Path2D();
    curve.moveTo(-420, canvas.height + 90);
    curve.lineTo(-420, horizonY + 178);
    curve.quadraticCurveTo(canvas.width * 0.5, horizonY - 118, canvas.width + 420, horizonY + 182);
    curve.lineTo(canvas.width + 420, canvas.height + 90);
    curve.closePath();
    return curve;
  }

  function paintProceduralFallback() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.clip(makeHorizonMask());
    for (let band = 0; band < 7; band += 1) {
      const baseY = horizonY + 52 + band * 64;
      for (let i = 0; i < 52; i += 1) {
        const x = random() * canvas.width;
        const y = baseY + (random() - 0.5) * 96;
        const rx = 42 + random() * 190;
        const ry = 4 + random() * 20;
        const alpha = 0.08 + random() * 0.18;
        ctx.fillStyle = `rgba(238, 250, 255, ${alpha})`;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, (random() - 0.5) * 0.32, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function paintNasaClouds(sourceImage) {
    const source = document.createElement("canvas");
    source.width = canvas.width;
    source.height = canvas.height;
    const sourceCtx = source.getContext("2d");
    sourceCtx.drawImage(sourceImage, 0, 0, source.width, source.height);

    const image = sourceCtx.getImageData(0, 0, source.width, source.height);
    const pixels = image.data;
    for (let i = 0; i < pixels.length; i += 4) {
      const luminance = (pixels[i] * 0.3 + pixels[i + 1] * 0.59 + pixels[i + 2] * 0.11) / 255;
      const cloud = Math.max(0, (luminance - 0.08) / 0.78);
      pixels[i] = 235;
      pixels[i + 1] = 249;
      pixels[i + 2] = 255;
      pixels[i + 3] = Math.min(210, Math.pow(cloud, 1.24) * 210);
    }
    sourceCtx.putImageData(image, 0, 0);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.clip(makeHorizonMask());
    ctx.globalAlpha = 0.86;
    ctx.drawImage(
      source,
      source.width * 0.1,
      source.height * 0.23,
      source.width * 0.72,
      source.height * 0.46,
      0,
      horizonY + 28,
      canvas.width,
      canvas.height * 0.62
    );

    ctx.globalCompositeOperation = "screen";
    const brightShelf = ctx.createLinearGradient(0, horizonY + 8, 0, horizonY + 210);
    brightShelf.addColorStop(0, "rgba(230, 252, 255, 0.32)");
    brightShelf.addColorStop(0.45, "rgba(106, 210, 255, 0.12)");
    brightShelf.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = brightShelf;
    ctx.fillRect(0, horizonY + 8, canvas.width, 230);
    ctx.restore();
  }

  paintProceduralFallback();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.RepeatWrapping;

  const nasaClouds = new Image();
  nasaClouds.onload = () => {
    paintNasaClouds(nasaClouds);
    texture.needsUpdate = true;
  };
  nasaClouds.src = publicAsset("/textures/nasa-clouds-2048.jpg");

  return texture;
}

function createAtmosphereTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const horizonY = 318;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const glowPath = new Path2D();
  glowPath.moveTo(-420, horizonY + 178);
  glowPath.quadraticCurveTo(canvas.width * 0.5, horizonY - 118, canvas.width + 420, horizonY + 182);

  ctx.save();
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(116, 214, 255, 0.92)";
  ctx.shadowBlur = 42;
  ctx.strokeStyle = "rgba(226, 249, 255, 0.96)";
  ctx.lineWidth = 3.5;
  ctx.stroke(glowPath);
  ctx.shadowBlur = 94;
  ctx.strokeStyle = "rgba(59, 157, 255, 0.34)";
  ctx.lineWidth = 30;
  ctx.stroke(glowPath);
  ctx.restore();

  const air = ctx.createLinearGradient(0, horizonY - 128, 0, horizonY + 110);
  air.addColorStop(0, "rgba(96, 195, 255, 0)");
  air.addColorStop(0.5, "rgba(133, 221, 255, 0.2)");
  air.addColorStop(0.72, "rgba(61, 158, 255, 0.14)");
  air.addColorStop(1, "rgba(20, 79, 138, 0)");
  ctx.fillStyle = air;
  ctx.fillRect(0, horizonY - 128, canvas.width, 250);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function createEarthHorizonObject(object) {
  const root = new THREE.Group();
  root.position.set(...object.position);
  root.userData.object = object;

  const earthGroup = new THREE.Group();
  root.add(earthGroup);

  const surface = new THREE.Mesh(
    new THREE.PlaneGeometry(16.8, 7.15),
    new THREE.MeshBasicMaterial({
      map: createEarthSurfaceTexture(),
      transparent: true,
      depthWrite: false
    })
  );
  surface.userData.object = object;
  earthGroup.add(surface);

  const clouds = new THREE.Mesh(
    new THREE.PlaneGeometry(16.8, 7.15),
    new THREE.MeshBasicMaterial({
      map: createCloudTexture(),
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  clouds.position.z = 0.035;
  earthGroup.add(clouds);

  const atmosphere = new THREE.Mesh(
    new THREE.PlaneGeometry(16.8, 7.15),
    new THREE.MeshBasicMaterial({
      map: createAtmosphereTexture(),
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  atmosphere.position.z = 0.07;
  earthGroup.add(atmosphere);

  const pickMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(14.2, 4.1),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false
    })
  );
  pickMesh.position.set(0, -0.65, 0.12);
  pickMesh.userData.object = object;
  root.add(pickMesh);

  const halo = makeTargetHalo(2.2);
  halo.scale.set(3.6, 1.18, 0.08);
  halo.position.set(0, -0.55, 0.28);
  halo.userData.hoverOpacity = 0;
  root.add(halo);

  function update() {
    clouds.material.map.offset.x += object.rotationSpeed * 0.2;
  }

  return { root, mesh: pickMesh, halo, object, update };
}
