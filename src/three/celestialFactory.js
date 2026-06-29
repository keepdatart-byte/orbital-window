import * as THREE from "three";
import { makeAtmosphere, makePlume, makeSaturnRings, makeTargetHalo } from "./effects.js";
import { createEarthHorizonObject } from "./earthHorizon.js";
import { createDiscoveryObject } from "./discoveryObjects.js";
import { publicAsset } from "../utils/assets.js";

const loader = new THREE.TextureLoader();

function makeProceduralTexture(object) {
  const isHorizon = object.presentation === "horizon";
  const canvas = document.createElement("canvas");
  canvas.width = isHorizon ? 1024 : 512;
  canvas.height = isHorizon ? 512 : 256;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, object.fallbackColor);
  gradient.addColorStop(0.52, "#111827");
  gradient.addColorStop(1, object.fallbackColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (object.id === "jupiter" || object.id === "saturn") {
    for (let y = 0; y < canvas.height; y += 18) {
      ctx.fillStyle = y % 36 === 0 ? "rgba(255,245,210,0.42)" : "rgba(92,58,35,0.32)";
      ctx.fillRect(0, y + Math.sin(y) * 4, canvas.width, 8 + Math.random() * 6);
    }
    if (object.id === "jupiter") {
      ctx.fillStyle = "rgba(174,75,51,0.75)";
      ctx.beginPath();
      ctx.ellipse(340, 155, 42, 20, -0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (object.id === "earth") {
    const ocean = ctx.createLinearGradient(0, 0, 0, canvas.height);
    ocean.addColorStop(0, isHorizon ? "#1e5c91" : "#1c5f9c");
    ocean.addColorStop(0.36, isHorizon ? "#0c2848" : "#0e3158");
    ocean.addColorStop(0.72, "#061522");
    ocean.addColorStop(1, "#020812");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isHorizon ? "rgba(55,116,82,0.42)" : "rgba(63,139,98,0.64)";
    for (let i = 0; i < (isHorizon ? 32 : 18); i += 1) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * canvas.width, canvas.height * 0.22 + Math.random() * canvas.height * 0.45, 54 + Math.random() * 120, 8 + Math.random() * 32, Math.random() * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = isHorizon ? "rgba(235,248,255,0.23)" : "rgba(255,255,255,0.58)";
    for (let i = 0; i < (isHorizon ? 120 : 34); i += 1) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * canvas.width, canvas.height * 0.12 + Math.random() * canvas.height * 0.52, 22 + Math.random() * 90, 1.8 + Math.random() * 7, Math.random() * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = isHorizon ? "rgba(255,194,109,0.52)" : "rgba(255,197,116,0.55)";
    for (let i = 0; i < (isHorizon ? 520 : 170); i += 1) {
      const y = canvas.height * 0.55 + Math.random() * canvas.height * 0.38;
      ctx.fillRect(Math.random() * canvas.width, y, 0.7 + Math.random() * 1.5, 0.5 + Math.random() * 1.2);
    }
  } else {
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    for (let i = 0; i < 80; i += 1) {
      ctx.beginPath();
      ctx.arc(Math.random() * 512, Math.random() * 256, Math.random() * 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createCelestialObject(object) {
  if (object.presentation === "horizon") {
    return createEarthHorizonObject(object);
  }
  if (object.skyPosition) {
    return createDiscoveryObject(object);
  }

  const root = new THREE.Group();
  root.position.set(...object.position);
  root.userData.object = object;

  const isHorizon = object.presentation === "horizon";

  const material = new THREE.MeshStandardMaterial({
    color: isHorizon ? 0xffffff : object.fallbackColor,
    roughness: isHorizon ? 0.9 : 0.72,
    metalness: 0.04,
    emissive: new THREE.Color(isHorizon ? 0x02070d : object.fallbackColor),
    emissiveIntensity: isHorizon ? 0.01 : object.atmosphere ? 0.08 : 0.035,
    map: makeProceduralTexture(object)
  });

  loader.load(
    publicAsset(object.texture),
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      material.map = texture;
      material.needsUpdate = true;
    },
    undefined,
    () => {}
  );

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(object.radius, 64, 40), material);
  mesh.userData.object = object;
  if (isHorizon) {
    mesh.rotation.x = -0.08;
    mesh.rotation.z = -0.07;
  }
  root.add(mesh);

  const halo = makeTargetHalo(object.radius);
  root.add(halo);

  if (object.atmosphere) {
    const atmosphere = makeAtmosphere(object.radius, isHorizon);
    root.add(atmosphere);
  }
  if (object.rings) root.add(makeSaturnRings(object.radius));
  if (object.plume) root.add(makePlume(object.radius));

  return { root, mesh, halo, object };
}
