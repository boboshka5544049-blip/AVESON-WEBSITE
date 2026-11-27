const ROUTES = {
  "/": "pages/home/home.html",
  "/apps": "pages/home/home.html",
  "/computer": "pages/computer/computer.html",
  "/android": "pages/android/android.html",
  "/partner-apps": "pages/partner_apps/partner_apps.html",
  "/app": "pages/app_details/app_details.html"
};

const BASE_URL = new URL("../", import.meta.url);

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || hash === "/") return "/";
  return hash.split("?")[0].split("#")[0] || "/";
}

export async function navigateTo(path, updateHistory = true) {
  const route = path.split("?")[0] || "/";
  const pagePath = ROUTES[route];
  if (!pagePath) return;
  if (updateHistory) window.history.pushState({}, "", `#${path}`);
  const response = await fetch(new URL(pagePath, BASE_URL));
  if (!response.ok) throw new Error(`Page could not be loaded: ${pagePath}`);
  const container = document.getElementById("page-container");
  if (container) container.innerHTML = await response.text();
  document.dispatchEvent(new Event("pageChanged"));
  document.querySelectorAll(".main-navigation a, .main-nav a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${route}` || (route === "/" && link.getAttribute("href") === "#/apps"));
  });
}

export function initializeRouter() {
  const initial = currentRoute();
  navigateTo(initial, false);
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#/']");
    if (!link) return;
    const href = link.getAttribute("href");
    if (href.includes("#partner-catalog")) {
      event.preventDefault();
      navigateTo("/apps");
      setTimeout(() => document.getElementById("partner-catalog")?.scrollIntoView({ behavior: "smooth" }), 80);
      return;
    }
    event.preventDefault();
    navigateTo(href.slice(1)).catch(error => console.error(error));
  });
  window.addEventListener("hashchange", () => navigateTo(currentRoute(), false).catch(console.error));
  window.addEventListener("popstate", () => navigateTo(currentRoute(), false).catch(console.error));
}
