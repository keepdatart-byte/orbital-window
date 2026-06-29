import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { celestialObjects } from "../data/celestialObjects.js";
import { createCelestialObject } from "./celestialFactory.js";
import { createStarLayers } from "./stars.js";
import { createWarpField } from "./warpField.js";

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03070d);
  scene.fog = new THREE.FogExp2(0x03070d, 0.025);

  const camera = new THREE.PerspectiveCamera(43, window.innerWidth / window.innerHeight, 0.1, 80);
  camera.position.set(0, 0, 1.8);

  scene.add(new THREE.AmbientLight(0x6e8ca8, 0.32));
  const sun = new THREE.DirectionalLight(0xeaf7ff, 2.1);
  sun.position.set(-5, 4, 6);
  scene.add(sun);
  const rim = new THREE.PointLight(0x5fbfff, 2.8, 20);
  rim.position.set(3, 2, -2);
  scene.add(rim);

  const stars = createStarLayers();
  scene.add(stars);

  const warpField = createWarpField();
  scene.add(warpField.object);

  const world = new THREE.Group();
  scene.add(world);

  const celestial = celestialObjects.map(createCelestialObject);
  celestial.forEach((item) => world.add(item.root));

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(1, 1),
    0.28,
    0.72,
    0.18
  );
  composer.addPass(bloom);

  const mouseTarget = new THREE.Vector2(0, 0);
  const sectorTarget = new THREE.Vector2(0, 0);
  const sectorCurrent = new THREE.Vector2(0, 0);
  let warpBoost = 0;
  let viewportWidth = 1;
  let viewportHeight = 1;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    viewportWidth = Math.max(1, Math.floor(rect.width));
    viewportHeight = Math.max(1, Math.floor(rect.height));
    camera.aspect = viewportWidth / viewportHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(viewportWidth, viewportHeight, false);
    composer.setSize(viewportWidth, viewportHeight);
  };

  window.addEventListener("resize", resize);
  new ResizeObserver(resize).observe(canvas);
  resize();

  function setMouseParallax(x, y) {
    const rect = canvas.getBoundingClientRect();
    mouseTarget.set(
      ((x - rect.left) / Math.max(rect.width, 1) - 0.5) * 2,
      -((y - rect.top) / Math.max(rect.height, 1) - 0.5) * 2
    );
  }

  function warpToSector(sector) {
    const azimuth = (sector.focus?.azimuthDeg ?? 0) * Math.PI / 180;
    const elevation = (sector.focus?.elevationDeg ?? 0) * Math.PI / 180;
    sectorTarget.set(
      -Math.sin(azimuth) * 6.1,
      -Math.sin(elevation) * 3.8
    );
    celestial.forEach((item) => {
      if (item.object.presentation === "horizon") {
        item.root.visible = sector.id === "earth-orbit";
      } else {
        item.root.visible = true;
      }
    });
    warpBoost = 1;
  }

  function animate() {
    requestAnimationFrame(animate);
    sectorCurrent.lerp(sectorTarget, 0.055);
    world.position.x = sectorCurrent.x;
    world.position.y = sectorCurrent.y;
    world.rotation.y += (mouseTarget.x * 0.06 - world.rotation.y) * 0.035;
    world.rotation.x += (mouseTarget.y * 0.035 - world.rotation.x) * 0.035;
    warpBoost *= 0.925;
    stars.children.forEach((layer) => {
      const boost = warpBoost * 0.0016 * (layer.userData.depth ?? 1);
      layer.rotation.y += layer.userData.drift + boost;
      layer.rotation.x += layer.userData.drift * 0.35 + boost * 0.4;
    });
    warpField.update(warpBoost);
    bloom.strength = 0.28 + warpBoost * 0.62;

    celestial.forEach((item) => {
      if (item.update && item.object.presentation === "horizon") {
        item.update();
        return;
      }
      item.mesh.rotation.y += item.object.rotationSpeed;
      item.root.rotation.y += item.object.rotationSpeed * 0.12;
    });

    composer.render();
  }

  animate();

  return { renderer, scene, camera, celestial, setMouseParallax, warpToSector };
}
