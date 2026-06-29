import * as THREE from "three";
import { skyPositionToVector } from "../data/observationPositions.js";
import { makeSaturnRings, makeTargetHalo } from "./effects.js";

function makeNebulaTexture(color) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(128, 128, 4, 128, 128, 118);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.28, "rgba(180, 220, 255, 0.32)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSignalMaterial(object) {
  const color = new THREE.Color(object.visual?.color ?? object.fallbackColor ?? "#9fdcff");
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: object.discovery?.initiallyVisible ? 0.72 : 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
}

function makeDiscoveryMesh(object) {
  const renderMode = object.visual?.renderMode ?? "signal-dot";
  const size = (object.visual?.size ?? object.radius ?? 0.08) * 2.15;
  const material = createSignalMaterial(object);

  if (renderMode === "nebula" || renderMode === "galaxy") {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(size * 6.6, size * (renderMode === "galaxy" ? 2.2 : 4.2)),
      new THREE.MeshBasicMaterial({
        map: makeNebulaTexture(object.visual?.color ?? "#9dc7ff"),
        transparent: true,
        opacity: object.discovery?.initiallyVisible ? 0.34 : 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    mesh.rotation.z = renderMode === "galaxy" ? -0.18 : 0.24;
    return mesh;
  }

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 32, 20), material);
  if (renderMode === "saturn") {
    const ring = makeSaturnRings(size);
    ring.scale.set(0.9, 0.9, 0.9);
    mesh.add(ring);
  }
  return mesh;
}

export function createDiscoveryObject(object) {
  const root = new THREE.Group();
  root.position.set(...skyPositionToVector(object.skyPosition));
  root.userData.object = object;

  const mesh = makeDiscoveryMesh(object);
  mesh.userData.object = object;
  root.add(mesh);

  const halo = makeTargetHalo(Math.max(object.visual?.size ?? object.radius ?? 0.12, 0.12));
  halo.material.opacity = 0;
  halo.userData.hoverOpacity = object.discovery?.initiallyVisible ? 0.18 : 0.12;
  root.add(halo);

  function update({ isDiscovered = false, signalStrength = 0 } = {}) {
    const strength = Math.max(0, Math.min(1, signalStrength / 100));
    const baseOpacity = object.discovery?.initiallyVisible || isDiscovered ? 0.58 : 0.16;
    if (mesh.material) {
      mesh.material.opacity = Math.min(0.94, baseOpacity + strength * 0.42);
    }
    root.scale.setScalar(1 + strength * 0.18);
  }

  return { root, mesh, halo, object, update };
}
