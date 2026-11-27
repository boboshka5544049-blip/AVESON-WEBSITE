
import { translate, getLanguage } from "./language_service.js";

export function updatePageTranslations() {
  document.documentElement.lang = getLanguage();

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = translate(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = translate(key);
  });
}

export function initializeTranslations() {
  updatePageTranslations();

  document.addEventListener("languageChanged", () => {
    updatePageTranslations();
  });

  document.addEventListener("pageChanged", () => {
    updatePageTranslations();
  });
}

