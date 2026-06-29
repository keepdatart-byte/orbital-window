import { isDiscovered } from "../storage/collectionStorage.js";
import { getObjectCopy } from "../data/celestialObjects.js";
import { imageFromObject } from "../services/nasaImageService.js";

export function renderCollection({ drawer, stats, grid, objects, collection, onSelect }) {
  const found = collection.discoveredIds.length;
  const rate = Math.round((found / objects.length) * 100);
  stats.innerHTML = `
    <span>Found: ${found} / ${objects.length}</span>
    <span>Collection Rate: ${rate}%</span>
  `;

  grid.innerHTML = objects
    .map((object) => {
      const unlocked = isDiscovered(collection, object.id);
      const style = `--object-color:${object.fallbackColor}`;
      const image = imageFromObject(object);
      const copy = getObjectCopy(object);
      if (!unlocked) {
        return `
          <button class="collection-card is-locked" type="button" style="${style}" data-id="${object.id}">
            <div class="thumb silhouette"></div>
            <p class="kicker">${object.catalogNo}</p>
            <h3>???</h3>
            <span>${object.type}</span>
            <strong>LOCKED</strong>
          </button>
        `;
      }

      return `
        <button class="collection-card is-unlocked" type="button" style="${style}" data-id="${object.id}">
          <div class="thumb image-thumb"><img src="${image.imageUrl}" alt="${image.title}" /></div>
          <p class="kicker">${object.catalogNo}</p>
          <h3>${object.name} <span>/ ${object.jpName}</span></h3>
          <div class="meta-row"><span>${object.type}</span><span>${object.discovery?.rarity ?? object.rarity}</span></div>
          <p>${copy.shortCopy}</p>
          <small>credit: ${image.credit}</small>
          <small>${collection.discoveredAt[object.id] ?? ""}</small>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".collection-card").forEach((card) => {
    card.addEventListener("click", () => {
      const object = objects.find((item) => item.id === card.dataset.id);
      if (object && isDiscovered(collection, object.id)) onSelect(object);
    });
  });

  drawer.setAttribute("aria-hidden", drawer.classList.contains("is-open") ? "false" : "true");
}

export function setDrawerOpen(drawer, isOpen) {
  drawer.classList.toggle("is-open", isOpen);
  drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
}
