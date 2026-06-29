import "./style.css";
import { celestialObjects } from "./data/celestialObjects.js";
import { observationSectors } from "./data/observationSectors.js";
import { applyObservationTheme, observationTheme, themeFromObject } from "./config/observationTheme.js";
import { createScene } from "./three/scene.js";
import { createInteraction } from "./three/interaction.js";
import { renderHoverHud, renderIdleHud, renderObjectHud } from "./ui/hud.js";
import { renderCollection, setDrawerOpen } from "./ui/collection.js";
import { renderDailyDiscovery } from "./ui/dailyDiscovery.js";
import { renderSignalMeter } from "./ui/signalMeter.js";
import { renderSectorNav, setActiveSector } from "./ui/sectorNav.js";
import { createScanner } from "./ui/scanner.js";
import { loadCollection, saveObject } from "./storage/collectionStorage.js";
import { fetchApod, localDailyFallback } from "./services/apodService.js";

const canvas = document.querySelector("#space-canvas");
const hudPanel = document.querySelector("#hud-panel");
const reticle = document.querySelector("#reticle");
const scanOverlay = document.querySelector("#scan-overlay");
const toast = document.querySelector("#toast");
const drawer = document.querySelector("#collection-drawer");
const collectionGrid = document.querySelector("#collection-grid");
const collectionStats = document.querySelector("#collection-stats");
const collectionToggle = document.querySelector("#collection-toggle");
const collectionClose = document.querySelector("#collection-close");
const signalMeter = document.querySelector("#signal-meter");
const dailyDiscovery = document.querySelector("#daily-discovery");
const sectorNav = document.querySelector("#sector-nav");
const warpOverlay = document.querySelector("#warp-overlay");
const warpLabel = document.querySelector("#warp-label");

let collection = loadCollection();
let selectedObject = null;
let scanTimer = 0;
let activeSector = observationSectors[0];
let warpTimer = 0;

const scene = createScene(canvas);
const scanner = createScanner(reticle, scanOverlay);
applyObservationTheme(observationTheme);

function foundCount() {
  return collection.discoveredIds.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

function refreshCollection() {
  renderCollection({
    drawer,
    stats: collectionStats,
    grid: collectionGrid,
    objects: celestialObjects,
    collection,
    onSelect: (object) => {
      selectedObject = object;
      renderObjectHud(hudPanel, object, collection, handleSave);
      setDrawerOpen(drawer, false);
    }
  });
}

function handleSave(object) {
  const wasKnown = collection.discoveredIds.includes(object.id);
  collection = saveObject(object.id);
  renderObjectHud(hudPanel, object, collection, handleSave);
  refreshCollection();
  showToast(wasKnown ? "RECORDED" : "NEW OBJECT RECORDED");
}

function scanObject(object, event, signalStrength = 100) {
  window.clearTimeout(scanTimer);
  renderSignalMeter(signalMeter, 100);
  applyObservationTheme(themeFromObject(object, 100));
  scanner.startScan(object, event);
  hudPanel.classList.add("is-scanning");
  scanTimer = window.setTimeout(() => {
    selectedObject = object;
    hudPanel.classList.remove("is-scanning");
    scanner.completeScan();
    renderObjectHud(hudPanel, object, collection, handleSave);
    scanner.show(object, event, { known: true });
  }, 950);
}

function showWarpOverlay(sector) {
  window.clearTimeout(warpTimer);
  warpLabel.textContent = `WARP TO ${sector.label}`;
  warpOverlay.classList.add("is-active");
  warpTimer = window.setTimeout(() => {
    warpOverlay.classList.remove("is-active");
  }, 2600);
}

function renderSectorHud(sector) {
  hudPanel.innerHTML = `
    <p class="kicker">OBSERVATION SECTOR</p>
    <h1>${sector.label}</h1>
    <p class="short-copy">${sector.hint}</p>
    <p class="muted">Move cursor across the window. Click a signal to scan.</p>
    <p class="muted">Found: ${foundCount()} / ${celestialObjects.length}</p>
  `;
}

function selectSector(sector) {
  if (!sector) return;
  activeSector = sector;
  selectedObject = null;
  window.clearTimeout(scanTimer);
  hudPanel.classList.remove("is-scanning");
  scanner.completeScan();
  scanner.hide();
  renderSignalMeter(signalMeter, 0);
  applyObservationTheme(observationTheme);
  setActiveSector(sectorNav, sector.id);
  renderSectorHud(sector);
  showWarpOverlay(sector);
  scene.warpToSector(sector);
}

renderIdleHud(hudPanel, foundCount(), celestialObjects.length);
renderSignalMeter(signalMeter, 0);
renderDailyDiscovery(dailyDiscovery, localDailyFallback());
fetchApod().then((daily) => renderDailyDiscovery(dailyDiscovery, daily));
refreshCollection();
renderSectorNav(sectorNav, observationSectors, activeSector.id, selectSector);

createInteraction({
  canvas,
  camera: scene.camera,
  celestial: scene.celestial,
  onHover: (object, event, signalStrength = 0) => {
    if (object) {
      const isKnown = collection.discoveredIds.includes(object.id);
      scanner.show(object, event, { known: isKnown });
      renderSignalMeter(signalMeter, signalStrength);
      applyObservationTheme(themeFromObject(object, signalStrength));
      if (!selectedObject) {
        renderHoverHud(hudPanel, object, foundCount(), celestialObjects.length, signalStrength, isKnown);
      }
    } else {
      scanner.hide();
      renderSignalMeter(signalMeter, 0);
      applyObservationTheme(observationTheme);
      if (!selectedObject) renderIdleHud(hudPanel, foundCount(), celestialObjects.length);
    }
  },
  onSelect: scanObject
});

window.addEventListener("pointermove", (event) => {
  scene.setMouseParallax(event.clientX, event.clientY);
});

collectionToggle.addEventListener("click", () => {
  refreshCollection();
  setDrawerOpen(drawer, !drawer.classList.contains("is-open"));
});

collectionClose.addEventListener("click", () => setDrawerOpen(drawer, false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setDrawerOpen(drawer, false);
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const index = observationSectors.findIndex((sector) => sector.id === activeSector.id);
    const next = observationSectors[(index + direction + observationSectors.length) % observationSectors.length];
    selectSector(next);
  }
});

window.addEventListener("storage", () => {
  collection = loadCollection();
  refreshCollection();
  if (selectedObject) renderObjectHud(hudPanel, selectedObject, collection, handleSave);
  else renderIdleHud(hudPanel, foundCount(), celestialObjects.length);
});
