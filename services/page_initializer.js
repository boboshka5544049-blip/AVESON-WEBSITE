import { getAvesonApps, getPartnerApps } from "./app_service.js";
import { renderApps } from "./app_render_service.js";
import { initializeSearch } from "./search_controller.js";
import { initializePlatformFilters } from "./filter_service.js";
import { initializeSystemFilters } from "./system_filter_service.js";
import { initializeCategoryFilters } from "./category_service.js";
import { initializeLanguageSelector } from "./language_controller.js";
import { initializeTranslations } from "./translation_service.js";
import { loadAppDetails } from "./app_details_service.js";

export function initializePageFeatures() {
  const avesonApps = getAvesonApps();
  const partnerApps = getPartnerApps();
  renderApps(avesonApps, "featuredApps");
  renderApps(partnerApps, "partnerApps");
  renderApps(partnerApps, "featuredPartnerApps");
  renderApps(avesonApps, "androidApps");
  renderApps(avesonApps.filter(app => (app.platforms || []).some(p => ["windows","macos","linux"].includes(String(p).toLowerCase()))), "computerApps");
  const count = document.getElementById("appsCount");
  if (count) count.textContent = `${avesonApps.length} ${avesonApps.length === 1 ? "app" : "apps"}`;
  initializeSearch();
  initializePlatformFilters();
  initializeSystemFilters();
  initializeCategoryFilters();
  initializeLanguageSelector();
  initializeTranslations();
  loadAppDetails();
}
