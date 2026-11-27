import { getAppById } from "./app_service.js";

export function loadAppDetails() {
  const params = new URLSearchParams(window.location.search);
  const appId = params.get("id");

  if (!appId) return null;

  const app = getAppById(appId);

  if (!app) return null;

  const name = document.getElementById("detailAppName");
  const category = document.getElementById("detailAppCategory");
  const rating = document.getElementById("detailAppRating");
  const size = document.getElementById("detailAppSize");
  const version = document.getElementById("detailAppVersion");
  const description = document.getElementById("detailAppDescription");
  const icon = document.getElementById("detailAppIcon");
  const download = document.getElementById("detailDownloadButton");

  if (name) name.textContent = app.name || "Application";
  if (category) category.textContent = app.category || "Category";
  if (rating) rating.textContent = `★ ${app.rating || "0.0"}`;
  if (size) size.textContent = app.size || "Unknown size";
  if (version) version.textContent = app.version || "Unknown version";
  if (description) description.textContent = app.description || "";

  if (icon && app.icon) {
    icon.innerHTML = "";
    const image = document.createElement("img");
    image.src = app.icon;
    image.alt = app.name || "Application";
    icon.appendChild(image);
  }

  if (download && app.downloadUrl) {
    download.href = app.downloadUrl;
    download.setAttribute("download", "");
  }

  return app;
}

