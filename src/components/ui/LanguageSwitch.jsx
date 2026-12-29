import { useI18n } from "../../i18n/context";

const LanguageSwitch = () => {
  const { lang, setLang, languages, t } = useI18n();

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.language}>
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          className={l.code === lang ? "is-active" : ""}
          aria-pressed={l.code === lang}
          title={l.name}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
