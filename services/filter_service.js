import { getAvesonApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";
let activePlatform = "all";
let activeCategory = "all";
let activeQuery = "";

function applyFilters() {
  const q = activeQuery.toLowerCase();
  const results = getAvesonApps().filter(app => {
    const platforms = (app.platforms || []).map(value => String(value).toLowerCase());
    const platformMatch = activePlatform === "all" || platforms.includes(activePlatform);
    const categoryMatch = activeCategory === "all" || String(app.category || "").toLowerCase().includes(activeCategory);
    const searchable = [app.name, app.description, app.category, ...(app.platforms || [])].join(" ").toLowerCase();
    return platformMatch && categoryMatch && searchable.includes(q);
  });
  renderApps(results, "featuredApps", "No apps match your filters");
  const count = document.getElementById("appsCount");
  if (count) count.textContent = `${results.length} ${results.length === 1 ? "app" : "apps"}`;
}
export function filterAppsByPlatform(platform) {
  return getAvesonApps().filter(app => !platform || platform === "all" || (app.platforms || []).some(p => String(p).toLowerCase() === platform.toLowerCase()));
}
export function initializePlatformFilters() {
  document.querySelectorAll("[data-platform]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-platform]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activePlatform = button.dataset.platform || "all";
    applyFilters();
  }));
  document.getElementById("appSearch")?.addEventListener("input", event => { activeQuery = event.target.value.trim(); applyFilters(); });
}
export function setCatalogCategory(category) { activeCategory = category || "all"; applyFilters(); }
