import { initializePageFeatures } from "./services/page_initializer.js";
import { initializeRouter } from "./services/router_service.js";
import { initializeMobileMenu } from "./services/menu_service.js";

const BASE_URL = new URL("./", import.meta.url);
const COMPONENTS = {
  header: new URL("components/header/header.html", BASE_URL),
  navigation: new URL("components/navigation/navigation.html", BASE_URL),
  footer: new URL("components/footer/footer.html", BASE_URL)
};
async function loadHTML(url, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not load ${url}`);
    container.innerHTML = await response.text();
  } catch (error) {
    console.error("Loading error:", error);
    container.innerHTML = '<p class="load-error">This section could not be loaded. Please refresh the page.</p>';
  }
}
async function initializeWebsite() {
  await Promise.all([
    loadHTML(COMPONENTS.header, "header-container"),
    loadHTML(COMPONENTS.navigation, "navigation-container"),
    loadHTML(COMPONENTS.footer, "footer-container")
  ]);
  initializeMobileMenu();
  document.addEventListener("pageChanged", initializePageFeatures);
  initializeRouter();
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
}
document.addEventListener("DOMContentLoaded", initializeWebsite);
