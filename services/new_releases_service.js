
import { getAvesonApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";

export function getNewReleases() {
  return [...getAvesonApps()]
    .filter(app => app.releaseDate)
    .sort(
      (a, b) =>
        new Date(b.releaseDate) - new Date(a.releaseDate)
    )
    .slice(0, 8);
}

export function initializeNewReleases() {
  const apps = getNewReleases();

  renderApps(apps, "newReleases");

  return apps;
}

