
import { initializePageFeatures } from "./services/page_initializer.js";
import { initializeRouter } from "./services/router_service.js";
import { initializeMobileMenu } from "./services/menu_service.js";

const COMPONENTS = {
  header: "./components/header/header.html",
  navigation: "./components/navigation/navigation.html",
  footer: "./components/footer/footer.html"
};

const PAGES = {
  "/": "./pages/home/home.html",
  "/computer": "./pages/computer/computer.html",
  "/android": "./pages/android/android.html",
  "/partner-apps": "./pages/partner_apps/partner_apps.html",
  "/app": "./pages/app_details/app_details.html"
};

async function loadHTML(path, containerId) {
  const container = document.getElementById(containerId);

  if (!container) return;

  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`Could not load ${path}`);
    }

    container.innerHTML = await response.text();
  } catch (error) {
    console.error("Loading error:", error);
  }
}

async function loadPage() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = PAGES[path] || PAGES["/"];

  await loadHTML(page, "page-container");

  initializePageFeatures();
}

async function initializeWebsite() {
  await Promise.all([
    loadHTML(COMPONENTS.header, "header-container"),
    loadHTML(COMPONENTS.navigation, "navigation-container"),
    loadHTML(COMPONENTS.footer, "footer-container")
  ]);

  initializeMobileMenu();
  initializeRouter();

  await loadPage();
}

document.addEventListener("DOMContentLoaded", initializeWebsite);

document.addEventListener("pageChanged", () => {
  initializePageFeatures();
});

