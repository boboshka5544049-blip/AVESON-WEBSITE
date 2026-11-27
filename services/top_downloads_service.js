
import { getAvesonApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";

export function getTopDownloads() {
  return [...getAvesonApps()]
    .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
    .slice(0, 8);
}

export function initializeTopDownloads() {
  const apps = getTopDownloads();

  renderApps(apps, "topDownloads");

  return apps;
}

