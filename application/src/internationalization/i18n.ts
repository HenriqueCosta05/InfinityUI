import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";
import commonEn from "../../public/locales/en/common.json";

void i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: ["en"],
    ns: ["common"],
    defaultNS: "common",
    interpolation: { escapeValue: false },
    backend: { loadPath: "/locales/{{lng}}/{{ns}}.json" },
    // preloaded so the app (and tests, no real HTTP server) never render key
    // fallbacks before the backend fetch resolves; backend still lazy-loads
    // any namespace added later.
    resources: { en: { common: commonEn } },
  });

export default i18n;
