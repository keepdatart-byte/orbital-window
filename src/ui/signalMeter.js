export function renderSignalMeter(container, strength = 0) {
  const value = Math.max(0, Math.min(100, Math.round(strength)));
  container.innerHTML = `
    <span>SIGNAL</span>
    <strong>${value}%</strong>
    <i style="--signal-strength:${value}%"></i>
  `;
  container.classList.toggle("is-active", value > 0);
}

