import { useEffect } from "react";
import { I18nContext } from "./context";
import { translations } from "./translations";

// The site is English only; components read copy through useI18n().
const value = { lang: "en", t: translations.en };

const I18nProvider = ({ children }) => {
  useEffect(() => {
    document.documentElement.lang = "en";
    document.title = translations.en.meta.title;
  }, []);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export default I18nProvider;
