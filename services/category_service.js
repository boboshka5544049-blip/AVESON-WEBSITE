import { getAllApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";

export function filterAppsByCategory(category) {
  const apps = getAllApps();

  if (!category || category === "all") {
    return apps;
  }

  return apps.filter(app =>
    (app.category || "").toLowerCase() === category.toLowerCase()
  );
}

export function initializeCategoryFilters() {
  const buttons = document.querySelectorAll("[data-category]");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      const results = filterAppsByCategory(button.dataset.category);

      renderApps(results, "featuredApps");
    });
  });
}

