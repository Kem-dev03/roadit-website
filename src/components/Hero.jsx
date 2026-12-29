import "./Hero.css";
import heroImg from "../assets/hero.png";
import { TechStack } from "../data/roaditdata";
import { useI18n } from "../i18n/context";

const Hero = () => {
  const { t } = useI18n();

  return (
    <section id="home" className="hero">
      <div
        className="hero-split"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content">
          <p className="hero-tag">{t.hero.tag}</p>
          <h1 className="hero-title">
            {t.hero.titleStart} <span className="code-brackets">{"{ }"}</span>
            <br />
            {t.hero.titleEnd}
          </h1>
          <p className="hero-desc">{t.hero.desc}</p>
        </div>
      </div>

      <div className="container">
        <ul className="hero-stack" aria-label={t.hero.stackLabel}>
          {TechStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
