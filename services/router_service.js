const ROUTES = {
  "/": "./pages/home/home.html",
  "/computer": "./pages/computer/computer.html",
  "/android": "./pages/android/android.html",
  "/partner-apps": "./pages/partner_apps/partner_apps.html",
  "/app": "./pages/app_details/app_details.html"
};

export async function navigateTo(path) {
  const url = new URL(path, window.location.origin);
  const route = url.pathname;

  if (!ROUTES[route]) return;

  window.history.pushState({}, "", url.pathname + url.search);

  const response = await fetch(ROUTES[route]);

  if (!response.ok) {
    throw new Error("Page could not be loaded.");
  }

  const container = document.getElementById("page-container");

  if (container) {
    container.innerHTML = await response.text();
  }

  document.dispatchEvent(new Event("pageChanged"));
}

export function initializeRouter() {
  document.addEventListener("click", event => {
    const link = event.target.closest("a");

    if (!link || link.origin !== window.location.origin) return;

    const route = new URL(link.href).pathname;

    if (!ROUTES[route]) return;

    event.preventDefault();
    navigateTo(link.href);
  });

  window.addEventListener("popstate", () => {
    navigateTo(window.location.pathname + window.location.search);
  });
}
