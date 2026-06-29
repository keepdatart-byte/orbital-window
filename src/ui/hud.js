import { isDiscovered } from "../storage/collectionStorage.js";
import { getObjectCopy } from "../data/celestialObjects.js";
import { imageFromObject } from "../services/nasaImageService.js";

export function renderIdleHud(container, found, total) {
  container.innerHTML = `
    <p class="kicker">OBSERVATION MODE</p>
    <h1>Move cursor to scan celestial objects.</h1>
    <p class="muted">Found: ${found} / ${total}</p>
  `;
}

export function renderHoverHud(container, object, found, total, signalStrength = 0, isKnown = false) {
  const copy = getObjectCopy(object);
  container.innerHTML = `
    <p class="kicker">${isKnown ? "TARGET PREVIEW" : "UNKNOWN OBJECT"}</p>
    <h1>${isKnown ? `${object.name} <span>/ ${object.jpName}</span>` : "Unresolved Signal"}</h1>
    <div class="meta-row">
      <span>${object.catalogNo}</span>
      <span>SIGNAL ${Math.round(signalStrength)}%</span>
    </div>
    <p class="short-copy">${isKnown ? copy.shortCopy : "Move closer and click to scan this faint object."}</p>
    <p class="muted">Click to scan. Found: ${found} / ${total}</p>
  `;
}

export function renderObjectHud(container, object, collection, onSave) {
  const saved = isDiscovered(collection, object.id);
  const copy = getObjectCopy(object);
  const image = imageFromObject(object);
  container.innerHTML = `
    <p class="kicker">${object.catalogNo}</p>
    <h1>${object.name} <span>/ ${object.jpName}</span></h1>
    <figure class="nasa-thumb">
      <img src="${image.imageUrl}" alt="${image.title}" />
      <figcaption>${image.title} · credit: ${image.credit}</figcaption>
    </figure>
    <div class="meta-row">
      <span>${object.type}</span>
      <span>${object.discovery?.rarity ?? object.rarity}</span>
    </div>
    <p class="short-copy">${copy.shortCopy}</p>
    <p>${copy.scanText}</p>
    <p class="deep-text">${copy.deepText}</p>
    <button class="hud-button save-button" type="button">${saved ? "RECORDED" : "図鑑に保存"}</button>
  `;
  const button = container.querySelector(".save-button");
  button.disabled = saved;
  button.addEventListener("click", () => onSave(object));
}
