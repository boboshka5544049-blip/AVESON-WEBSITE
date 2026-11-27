import AVESON_APPS from "../data/aveson_apps.json" with { type: "json" };
import PARTNER_APPS from "../data/partner_apps.json" with { type: "json" };

export function getAvesonApps() {
  return AVESON_APPS.apps || [];
}

export function getPartnerApps() {
  return PARTNER_APPS.apps || [];
}

export function getAllApps() {
  return [
    ...getAvesonApps(),
    ...getPartnerApps()
  ];
}

export function getAppById(id) {
  return getAllApps().find(app => app.id === id) || null;
}

