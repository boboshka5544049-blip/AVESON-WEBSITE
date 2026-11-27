import { searchApps } from "./search_service.js";
import { renderApps } from "./app_render_service.js";

export function initializeSearch() {
  const searchInput = document.getElementById("appSearch");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const results = searchApps(searchInput.value);

    renderApps(results, "featuredApps");
    renderApps(results, "topDownloads");
    renderApps(results, "newReleases");
    renderApps(results, "computerApps");
    renderApps(results, "androidApps");
    renderApps(results, "partnerApps");
    renderApps(results, "featuredPartnerApps");
  });
}
