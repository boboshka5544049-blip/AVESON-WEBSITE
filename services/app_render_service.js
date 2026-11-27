
import { startDownload } from "./download_service.js";

export function renderAppCard(app) {
  const card = document.createElement("article");
  card.className = "app-card";

  const icon = document.createElement("img");
  icon.className = "app-icon";
  icon.src = app.icon || "./assets/icons/default-app.png";
  icon.alt = app.name || "Application";
  icon.loading = "lazy";

  const name = document.createElement("h3");
  name.className = "app-name";
  name.textContent = app.name || "Unnamed App";

  const description = document.createElement("p");
  description.className = "app-description";
  description.textContent = app.description || "";

  const category = document.createElement("span");
  category.className = "app-category";
  category.textContent = app.category || "Application";

  const details = document.createElement("a");
  details.className = "btn btn-secondary";
  details.href = `/app?id=${encodeURIComponent(app.id || "")}`;
  details.textContent = "Details";

  const download = document.createElement("button");
  download.className = "btn btn-primary";
  download.type = "button";
  download.textContent = "Download";

  download.addEventListener("click", () => {
    const result = startDownload(app);

    if (!result.success) {
      alert(result.message);
    }
  });

  card.append(
    icon,
    name,
    description,
    category,
    details,
    download
  );

  return card;
}

export function renderApps(apps, containerId) {
  const container = document.getElementById(containerId);

  if (!container) return;

  container.replaceChildren();

  apps.forEach(app => {
    container.appendChild(renderAppCard(app));
  });
}

