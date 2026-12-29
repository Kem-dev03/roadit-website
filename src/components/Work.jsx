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
  const [active, setActive] = useState(Projects[0].id);

  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="work-head">
          <h2 className="section-title">{t.projects.title}</h2>
          <p>{t.projects.subtitle}</p>
        </div>

        <ul className="project-grid">
          {Projects.map((project) => (
            <li
              key={project.id}
              className={`project-card ${active === project.id ? "is-active" : ""}`}
              onMouseEnter={() => setActive(project.id)}
              onFocus={() => setActive(project.id)}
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
                <a
                  href="#contact"
                  className="project-arrow"
                  aria-label={t.projects.cta}
                >
                  <Arrow />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Work;
