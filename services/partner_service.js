
import PARTNER_APPS from "../data/partner_apps.json" with { type: "json" };

export function getFeaturedPartnerApps() {
  return PARTNER_APPS.apps.filter(app => app.featured === true);
}

export function getAllPartnerApps() {
  return PARTNER_APPS.apps || [];
}

export function getPartnerAppById(id) {
  return getAllPartnerApps().find(app => app.id === id) || null;
}

export function searchPartnerApps(query) {
  const searchText = query.trim().toLowerCase();

  if (!searchText) {
    return getAllPartnerApps();
  }

  return getAllPartnerApps().filter(app =>
    (app.name || "").toLowerCase().includes(searchText) ||
    (app.description || "").toLowerCase().includes(searchText) ||
    (app.category || "").toLowerCase().includes(searchText)
  );
}

