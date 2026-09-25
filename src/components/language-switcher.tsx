import { useEffect } from "react";
import { Languages } from "lucide-react";

const supportedLanguages = ["en", "fr", "sw", "es", "de", "it", "nl", "pt"];

export function LanguageSwitcher() {
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      const translate = window.google?.translate;
      if (!translate) return;
      new translate.TranslateElement({
        pageLanguage: "en",
        includedLanguages: supportedLanguages.join(","),
        autoDisplay: false,
      }, "google_translate_element");
    };

    if (!document.querySelector("script[data-google-translate]")) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.dataset["googleTranslate"] = "true";
      document.body.appendChild(script);
    } else if (window.google?.translate) {
      window.googleTranslateElementInit();
    }
  }, []);

  return <div className="language-switcher" aria-label="Choose language">
    <Languages className="language-switcher-icon" size={18} aria-hidden="true" />
    <span className="language-switcher-label">Languages</span>
    <div id="google_translate_element" className="language-switcher-widget" />
  </div>;
}

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google?: {
      translate?: {
        TranslateElement: new (options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean }, elementId: string) => unknown;
      };
    };
  }
}
