import * as THREE from "three";

export function createInteraction({ canvas, camera, celestial, onHover, onSelect }) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hovered = null;
  let hoveredSignal = 0;
  let lastSelectAt = 0;

  function setPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick(event) {
    setPointer(event);
    raycaster.setFromCamera(pointer, camera);
    const meshes = celestial.map((item) => item.mesh);
    const hits = raycaster.intersectObjects(meshes, false);
    let next = hits[0]?.object?.userData?.object ?? null;
    let signalStrength = next ? 100 : 0;

    if (!next) {
      let closest = { object: null, distance: Infinity };
      celestial.forEach((item) => {
        const projected = item.root.position.clone().project(camera);
        const dx = projected.x - pointer.x;
        const dy = projected.y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < closest.distance) closest = { object: item.object, distance };
      });
      const threshold = 0.2;
      if (closest.object && closest.distance < threshold) {
        next = closest.object;
        signalStrength = Math.round((1 - closest.distance / threshold) * 86);
      }
    }

    hoveredSignal = signalStrength;
    if (hovered?.id !== next?.id) {
      hovered = next;
      celestial.forEach((item) => {
        item.halo.material.opacity = next?.id === item.object.id ? item.halo.userData.hoverOpacity ?? 0.22 : 0;
        item.update?.({
          signalStrength: next?.id === item.object.id ? signalStrength : 0,
          isDiscovered: false
        });
      });
      onHover(next, event, signalStrength);
    } else if (next) {
      celestial.forEach((item) => {
        if (next?.id === item.object.id) item.update?.({ signalStrength });
      });
      onHover(next, event, signalStrength);
    }
  }

  function selectHovered(event) {
    const now = window.performance.now();
    if (now - lastSelectAt < 360) return;
    lastSelectAt = now;
    if (hovered) onSelect(hovered, event, hoveredSignal || 100);
  }

  canvas.addEventListener("pointermove", pick);
  canvas.addEventListener("pointerdown", pick);
  canvas.addEventListener("pointerup", selectHovered);
  canvas.addEventListener("click", (event) => {
    if (!hovered) pick(event);
    selectHovered(event);
  });
}
