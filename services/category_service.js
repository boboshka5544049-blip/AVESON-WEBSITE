import { getAvesonApps } from "./app_service.js";
import { setCatalogCategory } from "./filter_service.js";
export function filterAppsByCategory(category) {
  if (!category || category === "all") return getAvesonApps();
  return getAvesonApps().filter(app => String(app.category || "").toLowerCase().includes(category.toLowerCase()));
}
export function initializeCategoryFilters() {
  document.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-category]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    setCatalogCategory(button.dataset.category);
  }));
}
