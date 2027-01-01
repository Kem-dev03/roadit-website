import { useEffect, useState } from "react";
import "./Navbar.css";
import { NavLinks, mailtoHref } from "../data/roaditdata";
import { useI18n } from "../i18n/context";
import logo from "../assets/logo/roadit-dark.png";
import logoLight from "../assets/logo/roadit-light.png";
import ThemeToggle from "./ui/ThemeToggle";

const Navbar = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const close = () => setOpen(false);

  // Highlight the link of the section that has reached the upper part of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = "";
      NavLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      // At the very bottom the last section is current even if it is short.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = NavLinks[NavLinks.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="navbar-wrap">
      <div className={`navbar ${open ? "is-open" : ""}`}>
        <a href="#home" className="nav-logo" onClick={close}>
          <img className="logo-light-theme" src={logo} alt="RoadIT" />
          <img className="logo-dark-theme" src={logoLight} alt="RoadIT" />
        </a>

        <nav id="primary-nav" className="nav-links" aria-label="Primary">
          <ul>
            {NavLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={active === item.id ? "is-active" : ""}
                  onClick={close}
                >
                  {t.nav[item.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={mailtoHref}
            className="nav-cta"
            title={t.nav.ctaTitle}
            onClick={close}
          >
            <span className="nav-cta-label">{t.nav.cta}</span>
            {/* Phones: an envelope replaces the text and arrow */}
            <svg
              className="nav-cta-mail"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="m4 7 8 6 8-6" />
            </svg>
            <svg
              className="nav-cta-arrow"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn burger"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
