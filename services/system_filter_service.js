import { getAllApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";

export function filterAppsBySystem(system) {
  const apps = getAllApps();

  if (!system || system === "all") {
    return apps.filter(app =>
      (app.platforms || []).some(platform =>
        ["windows", "macos", "linux"].includes(platform.toLowerCase())
      )
    );
  }

  return apps.filter(app =>
    (app.platforms || []).some(platform =>
      platform.toLowerCase() === system.toLowerCase()
    )
  );
}

export function initializeSystemFilters() {
  const buttons = document.querySelectorAll("[data-system]");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      const results = filterAppsBySystem(button.dataset.system);

      renderApps(results, "computerApps");
    });
  });
}

