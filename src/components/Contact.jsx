import "./Contact.css";
import { mailtoHref } from "../data/roaditdata";
import { useI18n } from "../i18n/context";

const ArrowUpRight = () => (
  <svg
    width="16"
    height="16"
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
);

// No form: the button opens a new email to RoadIT in the visitor's
// own mail app, the same way roadit.eu works.
const Contact = () => {
  const { t } = useI18n();
  const c = t.contact;

  return (
    <section id="contact" className="section contact">
      {/* Green scribble, top left */}
      <svg
        className="deco contact-zigzag"
        viewBox="0 0 130 40"
        aria-hidden="true"
      >
        <path
          d="M4 30 L18 8 L30 30 L44 8 L56 30 L70 8 L82 30 L96 8 L108 30 L124 12"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.8"
        />
      </svg>

      <div className="container">
        <p className="contact-watermark" aria-hidden="true">
          {c.watermark}
        </p>

        <h2 className="section-title">{c.title}</h2>
        <p className="contact-subtitle">{c.subtitle}</p>

        <div className="contact-grid">
          <div className="contact-main">
            <p className="contact-lead">{c.lead}</p>
            <a href={mailtoHref} className="contact-cta">
              {c.cta}
              <ArrowUpRight />
            </a>
          </div>

          <aside className="contact-info">
            <svg
              className="deco contact-gridball"
              viewBox="0 0 100 90"
              aria-hidden="true"
            >
              <g
                transform="rotate(12 50 50)"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              >
                {[22, 34, 46, 58, 70, 82].map((v) => (
                  <path key={`h${v}`} d={`M16 ${v} H92`} />
                ))}
                {[22, 34, 46, 58, 70, 82].map((v) => (
                  <path key={`v${v}`} d={`M${v} 16 V92`} />
                ))}
              </g>
              <circle
                cx="34"
                cy="24"
                r="16"
                fill="var(--accent)"
                opacity="0.85"
              />
            </svg>
            <div>
              <p className="info-label">{c.locationLabel}</p>
              <p className="info-value">{c.location}</p>
              <p className="info-note">{c.locationNote}</p>
            </div>
            <svg
              className="deco contact-spiral"
              viewBox="0 0 80 80"
              aria-hidden="true"
            >
              {[36, 29, 22, 15, 8].map((r, i) => (
                <ellipse
                  key={r}
                  cx={40 + i * 1.5}
                  cy={40 + i}
                  rx={r}
                  ry={r * 0.92}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                />
              ))}
            </svg>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Contact;
