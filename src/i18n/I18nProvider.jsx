import { useEffect, useMemo, useState } from "react";
import { I18nContext } from "./context";
import { LANGUAGES, translations } from "./translations";

const STORAGE_KEY = "roadit-lang";
const SUPPORTED = LANGUAGES.map((l) => l.code);

const detectLanguage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  return SUPPORTED.includes(browser) ? browser : "en";
};

const I18nProvider = ({ children }) => {
  const [lang, setLang] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: translations[lang], languages: LANGUAGES }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export default I18nProvider;
