import { localDailyFallback } from "../services/apodService.js";

export function renderDailyDiscovery(container, daily = localDailyFallback()) {
  container.innerHTML = `
    <p class="kicker">TODAY'S SIGNAL</p>
    <strong>${daily.title}</strong>
    <span>${daily.date}</span>
  `;
}

