import { translate, getLanguage } from "./language_service.js";
let listenersReady = false;
export function updatePageTranslations() {
  document.documentElement.lang = getLanguage();
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = translate(element.dataset.i18nPlaceholder);
  });
}
export function initializeTranslations() {
  updatePageTranslations();
  if (listenersReady) return;
  listenersReady = true;
  document.addEventListener("languageChanged", updatePageTranslations);
  document.addEventListener("pageChanged", updatePageTranslations);
}
