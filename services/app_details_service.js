import { getAppById } from "./app_service.js";
export function loadAppDetails() {
  const hash = window.location.hash || "";
  const queryString = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1).split("#")[0] : window.location.search.slice(1);
  const appId = new URLSearchParams(queryString).get("id");
  if (!appId) return null;
  const app = getAppById(appId);
  if (!app) return null;
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set("detailAppName", app.name || "Application");
  set("detailAppCategory", app.category || "Category");
  set("detailAppRating", app.rating ? `★ ${app.rating}` : "Not rated");
  set("detailAppSize", app.size || "Size not provided");
  set("detailAppVersion", app.version || "Version not provided");
  set("detailAppDescription", app.description || "");
  const icon = document.getElementById("detailAppIcon");
  if (icon && app.icon) {
    icon.replaceChildren();
    const image = document.createElement("img"); image.src = app.icon; image.alt = app.name || "Application"; icon.append(image);
  }
  const download = document.getElementById("detailDownloadButton");
  if (download) {
    if (app.downloadUrl) { download.href = app.downloadUrl; download.target = "_blank"; download.rel = "noopener noreferrer"; }
    else { download.removeAttribute("href"); download.textContent = "Coming soon"; download.setAttribute("aria-disabled", "true"); }
  }
  return app;
}
