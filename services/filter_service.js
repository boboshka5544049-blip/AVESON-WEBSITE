import { getAllApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";

export function filterAppsByPlatform(platform) {
  const apps = getAllApps();

  if (!platform || platform === "all") {
    return apps;
  }

  return apps.filter(app =>
    (app.platforms || []).some(
      item => item.toLowerCase() === platform.toLowerCase()
    )
  );
}

export function initializePlatformFilters() {
  const buttons = document.querySelectorAll("[data-platform]");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      const platform = button.dataset.platform;
      const results = filterAppsByPlatform(platform);

      renderApps(results, "featuredApps");
    });
  });
}
