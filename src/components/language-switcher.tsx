import { useEffect } from "react";

const supportedLanguages = ["en", "fr", "sw", "es", "de", "it", "nl", "pt"];

function browserLanguage() {
  const language = navigator.language.split("-")[0].toLowerCase();
  return supportedLanguages.includes(language) ? language : "en";
}

export function LanguageSwitcher() {
  useEffect(() => {
    const language = browserLanguage();
    if (language !== "en" && !document.cookie.includes("googtrans=")) {
      document.cookie = `googtrans=/en/${language}; path=/`;
    }

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement({
        pageLanguage: "en",
        includedLanguages: supportedLanguages.join(","),
        autoDisplay: false,
      }, "google_translate_element");
    };

    if (!document.querySelector("script[data-google-translate]")) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.dataset.googleTranslate = "true";
      document.body.appendChild(script);
    } else if (window.google?.translate) {
      window.googleTranslateElementInit();
    }
  }, []);

  return <div id="google_translate_element" className="language-switcher" aria-label="Choose language" />;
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
