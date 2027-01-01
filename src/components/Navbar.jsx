import { useEffect, useState } from "react";
import "./Navbar.css";
import { NavLinks } from "../data/roaditdata";
import { useI18n } from "../i18n/context";
import logo from "../assets/logo/roadit-dark.png";
import logoLight from "../assets/logo/roadit-light.png";
import ThemeToggle from "./ui/ThemeToggle";

const Navbar = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const close = () => setOpen(false);

  // "Let's talk": jump to the form and put the cursor in the first field,
  // so the visitor can start typing straight away.
  const startTalk = (e) => {
    const section = document.getElementById("contact");
    if (!section) return;
    e.preventDefault();
    close();
    section.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", "#contact");
    // Focus only once scrolling stops: focusing mid-scroll makes mobile
    // browsers cut the smooth scroll short. The timer covers browsers
    // without "scrollend" and the case where no scroll was needed.
    let done = false;
    const focusField = () => {
      if (done) return;
      done = true;
      window.removeEventListener("scrollend", focusField);
      section
        .querySelector('input[name="name"]')
        ?.focus({ preventScroll: true });
    };
    window.addEventListener("scrollend", focusField);
    setTimeout(focusField, 1200);
  };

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
          <a href="#contact" className="nav-cta" onClick={startTalk}>
            <span className="nav-cta-label">{t.nav.cta}</span>
            <svg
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
