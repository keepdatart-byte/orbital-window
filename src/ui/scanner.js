export function createScanner(reticle, overlay) {
  const label = reticle.querySelector("#reticle-label");
  const readoutName = overlay?.querySelector("#scan-readout-name");

  function move(event) {
    reticle.style.left = `${event.clientX}px`;
    reticle.style.top = `${event.clientY}px`;
  }

  function show(object, event, options = {}) {
    move(event);
    reticle.classList.add("is-visible");
    reticle.classList.remove("is-scanning");
    label.textContent = object
      ? options.known
        ? `${object.catalogNo} TARGET`
        : "UNKNOWN OBJECT"
      : "TARGET";
  }

  function hide() {
    reticle.classList.remove("is-visible", "is-scanning");
  }

  function scanning(event) {
    move(event);
    reticle.classList.add("is-visible", "is-scanning");
    label.textContent = "SCANNING...";
  }

  function startScan(object, event) {
    scanning(event);
    if (readoutName) readoutName.textContent = `${object.catalogNo} / ${object.name}`;
    overlay?.classList.add("is-active");
  }

  function completeScan() {
    overlay?.classList.remove("is-active");
  }

  return { show, hide, scanning, startScan, completeScan };
}
