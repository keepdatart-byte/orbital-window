export function renderSectorNav(container, sectors, activeId, onSelect) {
  container.innerHTML = sectors
    .map(
      (sector) => `
        <button
          class="sector-button${sector.id === activeId ? " is-active" : ""}"
          type="button"
          data-sector-id="${sector.id}"
          title="${sector.hint}"
          aria-pressed="${sector.id === activeId}"
        >
          <span>${sector.shortLabel}</span>
          <small>${sector.label}</small>
        </button>
      `
    )
    .join("");

  container.querySelectorAll("[data-sector-id]").forEach((button) => {
    const sector = sectors.find((item) => item.id === button.dataset.sectorId);
    button.addEventListener("click", () => onSelect(sector));
  });
}

export function setActiveSector(container, activeId) {
  container.querySelectorAll("[data-sector-id]").forEach((button) => {
    const isActive = button.dataset.sectorId === activeId;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}
