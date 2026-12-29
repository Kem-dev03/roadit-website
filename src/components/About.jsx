import "./About.css";
import photo1 from "../assets/photos/about-1.jpg";
import photo2 from "../assets/photos/about-2.jpg";
import photo3 from "../assets/photos/about-3.jpg";
import { useI18n } from "../i18n/context";

const About = () => {
  const { t } = useI18n();

  return (
    <section id="about" className="section about">
      {/* Grid with two overlapping blue circles, top right */}
      <svg
        className="deco about-grid-deco"
        viewBox="0 0 120 110"
        aria-hidden="true"
      >
        <g
          transform="rotate(14 60 60)"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        >
          {[20, 34, 48, 62, 76, 90].map((v) => (
            <path key={`h${v}`} d={`M14 ${v} H104`} />
          ))}
          {[20, 34, 48, 62, 76, 90].map((v) => (
            <path key={`v${v}`} d={`M${v} 14 V104`} />
          ))}
        </g>
        <circle cx="38" cy="26" r="16" fill="var(--blue)" opacity="0.85" />
        <circle cx="48" cy="38" r="16" fill="var(--blue)" />
      </svg>

      <div className="container about-inner">
        <div className="about-collage">
          {/* Green half circle, top */}
          <svg
            className="deco about-semi"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              d="M2 10a8 8 0 0 1 16 0Z"
              fill="var(--accent)"
              transform="rotate(-30 10 10)"
            />
          </svg>
          {/* Green leaf, top right */}
          <svg
            className="deco about-leaf"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M4 20C4 9 11 4 20 4c0 9-5 16-16 16Z"
              fill="var(--accent)"
              opacity="0.8"
            />
          </svg>
          {/* Dotted circle with starburst, bottom left */}
          <svg
            className="deco about-burst"
            viewBox="0 0 80 80"
            aria-hidden="true"
          >
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="2 4"
            />
            <g stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round">
              <path d="M40 22v36M22 40h36M28 28l24 24M52 28 28 52" />
            </g>
          </svg>

          <img className="collage-tall" src={photo1} alt="" loading="lazy" />
          <div className="collage-stack">
            <img className="collage-top" src={photo2} alt="" loading="lazy" />
            <img
              className="collage-bottom"
              src={photo3}
              alt=""
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-text">
          <h2 className="section-title">{t.about.title}</h2>
          <p>{t.about.text}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
