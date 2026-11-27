import LANGUAGES from "../settings/languages.js";
import APP_SETTINGS from "../settings/app_settings.js";

let currentLanguage = APP_SETTINGS.defaultLanguage;

export function setLanguage(language) {
  if (!LANGUAGES[language]) {
    return false;
  }

  currentLanguage = language;
  document.documentElement.lang = language;

  return true;
}

export function getLanguage() {
  return currentLanguage;
}

export function translate(key) {
  return LANGUAGES[currentLanguage]?.[key] || key;
}
