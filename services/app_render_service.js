import { startDownload } from "./download_service.js";

function emptyState(message) {
  const node = document.createElement("div");
  node.className = "empty-state";
  const title = document.createElement("h3");
  title.textContent = message;
  const note = document.createElement("p");
  note.textContent = "New AVESON applications will be published here. Please check back soon.";
  node.append(title, note);
  return node;
}

export function renderAppCard(app) {
  const card = document.createElement("article");
  card.className = "app-card";
  const icon = document.createElement("img");
  icon.className = "app-icon";
  icon.src = app.icon || new URL("../assets/icons/default-app.png", import.meta.url).href;
  icon.alt = app.name || "Application";
  icon.loading = "lazy";
  icon.onerror = () => { icon.style.visibility = "hidden"; };
  const name = document.createElement("h3");
  name.className = "app-name";
  name.textContent = app.name || "Unnamed App";
  const description = document.createElement("p");
  description.className = "app-description";
  description.textContent = app.description || "";
  const category = document.createElement("span");
  category.className = "app-category";
  category.textContent = app.category || "Application";
  const actions = document.createElement("div");
  actions.className = "app-card-actions";
  const details = document.createElement("a");
  details.className = "btn btn-secondary";
  details.href = `#/app?id=${encodeURIComponent(app.id || "")}`;
  details.textContent = "Details";
  actions.append(details);
  if (app.downloadUrl) {
    const download = document.createElement("a");
    download.className = "btn btn-primary";
    download.href = app.downloadUrl;
    download.target = "_blank";
    download.rel = "noopener noreferrer";
    download.textContent = "Download";
    actions.append(download);
  } else {
    const unavailable = document.createElement("span");
    unavailable.className = "app-status";
    unavailable.textContent = app.status || "Coming soon";
    actions.append(unavailable);
  }
  card.append(icon, name, description, category, actions);
  return card;
}

export function renderApps(apps, containerId, emptyMessage = "No apps available yet") {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.replaceChildren();
  if (!Array.isArray(apps) || apps.length === 0) {
    container.appendChild(emptyState(emptyMessage));
    return;
  }
  apps.forEach(app => container.appendChild(renderAppCard(app)));
}
