import { useState } from "react";
import "./Services.css";
import { Services as services } from "../data/roaditdata";
import { useI18n } from "../i18n/context";

const Services = () => {
  const { t } = useI18n();
  const [active, setActive] = useState(services[0].id);

  return (
    <section id="service" className="section services">
      <div className="container">
        <div className="services-banner">
          {/* Loops, top left */}
          <svg
            className="deco banner-loops"
            viewBox="0 0 120 40"
            aria-hidden="true"
          >
            <path
              d="M4 30c10 0 14-20 4-20S2 30 22 30s14-20 4-20-6 20 14 20 14-20 4-20-6 20 14 20 14-20 4-20-6 20 14 20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          {/* Dotted green ball, bottom of the left column */}
          <svg
            className="deco banner-ball"
            viewBox="0 0 60 60"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="dots"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="4" cy="4" r="2.2" fill="#16181d" />
              </pattern>
            </defs>
            <circle cx="30" cy="30" r="28" fill="var(--accent)" />
            <circle cx="30" cy="30" r="28" fill="url(#dots)" opacity="0.55" />
          </svg>

          <div className="banner-left">
            <h2>
              {t.services.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            {/* Hand-drawn arrow pointing at the list */}
            <svg
              className="banner-arrow"
              viewBox="0 0 160 110"
              aria-hidden="true"
            >
              <path
                d="M8 100c18-6 30-20 24-34-5-12-22-6-16 8 7 16 34 10 52-8 20-20 40-40 78-52"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M134 6l14 8-12 10"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <ul className="banner-list">
            {services.map((s) => {
              const copy = t.services.items[s.id];
              const isActive = active === s.id;
              return (
                <li key={s.id} className={isActive ? "is-active" : ""}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`service-${s.id}`}
                    onClick={() => setActive(s.id)}
                  >
                    <span>{copy.title}</span>
                    <svg
                      className="item-arrow"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12h15M14 6l6 6-6 6" />
                    </svg>
                  </button>
                  <p id={`service-${s.id}`} hidden={!isActive}>
                    {copy.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
