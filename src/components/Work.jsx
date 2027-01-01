import { useState } from "react";
import "./Work.css";
import { Projects } from "../data/roaditdata";
import { useI18n } from "../i18n/context";

const Arrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Work = () => {
  const { t } = useI18n();
  // Card under the pointer or focus; falls back to the open card.
  const [hovered, setHovered] = useState(null);
  // Accordion: at most one card shows its details at a time.
  const [open, setOpen] = useState(null);
  const active = hovered ?? open ?? Projects[0].id;

  const toggle = (id) => setOpen((current) => (current === id ? null : id));

  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="work-head">
          <h2 className="section-title">{t.projects.title}</h2>
          <p>{t.projects.subtitle}</p>
        </div>

        <ul className="project-grid" onMouseLeave={() => setHovered(null)}>
          {Projects.map((project) => {
            const isOpen = open === project.id;
            const details = t.projects.details[project.id];
            const panelId = `project-details-${project.id}`;
            return (
              <li
                key={project.id}
                className={`project-card ${active === project.id ? "is-active" : ""} ${isOpen ? "is-open" : ""}`}
                onMouseEnter={() => setHovered(project.id)}
                onFocus={() => setHovered(project.id)}
                onBlur={() => setHovered(null)}
              >
                <div className="project-media">
                  <img src={project.image} alt="" loading="lazy" />
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-body">
                  <h3>{t.projects.items[project.id]}</h3>

                  <div id={panelId} className="project-details" inert={!isOpen}>
                    <div className="project-details-inner">
                      <p>{details.text}</p>
                      <ul>
                        {details.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <a href="#contact" className="project-cta">
                        {t.projects.cta}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="project-arrow"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label={
                      isOpen ? t.projects.hideDetails : t.projects.showDetails
                    }
                    onClick={() => toggle(project.id)}
                  >
                    <Arrow />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Work;
