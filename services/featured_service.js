
import { getAvesonApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";

export function getFeaturedApps() {
  return getAvesonApps().filter(app => app.featured === true);
}

export function initializeFeaturedApps() {
  const apps = getFeaturedApps();

  renderApps(apps, "featuredApps");

  return apps;
}

