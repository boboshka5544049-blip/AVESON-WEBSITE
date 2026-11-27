import { setLanguage, translate } from "./language_service.js";

export function initializeLanguageSelector() {
  const selector = document.getElementById("languageSelect");

  if (!selector) return;

  selector.addEventListener("change", () => {
    const language = selector.value;

    if (setLanguage(language)) {
      document.dispatchEvent(
        new CustomEvent("languageChanged", {
          detail: { language, translate }
        })
      );
    }
  });
}

