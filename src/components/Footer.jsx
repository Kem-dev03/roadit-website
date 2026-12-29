import "./Footer.css";
import logoWhite from "../assets/logo/roadit-white.png";
import { Company, NavLinks } from "../data/roaditdata";
import { useI18n } from "../i18n/context";

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <img src={logoWhite} alt="RoadIT" />
          </a>
          <p>{t.footer.text}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-links">
            {NavLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href}>{t.nav[l.id]}</a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${Company.email}`} className="footer-email">
            {Company.email}
          </a>
        </nav>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} {Company.legalName} {t.footer.rights}
      </div>
    </footer>
  );
};

export default Footer;
