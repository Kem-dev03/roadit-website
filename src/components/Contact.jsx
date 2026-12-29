import { useState } from "react";
import "./Contact.css";
import { Company, Services } from "../data/roaditdata";
import { useI18n } from "../i18n/context";
import { translations } from "../i18n/translations";

const TOPICS = [...Services.map((s) => s.id), "other"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: "", email: "", message: "", botcheck: "" };

// Web3Forms delivers submissions to the inbox tied to this access key.
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

// Errors are stored per field and translated at render time.
const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = true;
  if (!EMAIL_RE.test(values.email.trim())) errors.email = true;
  if (values.message.trim().length < 20) errors.message = true;
  return errors;
};

const topicLabel = (id, lang) => {
  const copy = translations[lang];
  return id === "other"
    ? copy.contact.otherTopic
    : copy.services.items[id].title;
};

// The inquiry email is written in English for the RoadIT team.
const sendInquiry = async (topic, values, lang) => {
  if (!ACCESS_KEY) throw Object.assign(new Error("config"), { code: "config" });
  const res = await fetch(WEB3FORMS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `${Company.inquirySubject}: ${topicLabel(topic, "en")}`,
      from_name: `${Company.name} website`,
      botcheck: values.botcheck,
      Topic: topicLabel(topic, "en"),
      Language: lang.toUpperCase(),
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw Object.assign(new Error(data.message || "generic"), {
      code: "generic",
    });
  }
};

const LongArrow = () => (
  <svg
    width="34"
    height="14"
    viewBox="0 0 34 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 10 L31 4 M25 1.5 L31 4 L27 9" />
  </svg>
);

const Contact = () => {
  const { t, lang } = useI18n();
  const c = t.contact;

  const [topic, setTopic] = useState(TOPICS[0]);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorCode, setErrorCode] = useState("");

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };

  const onBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendInquiry(topic, values, lang);
      setStatus("sent");
    } catch (err) {
      setErrorCode(
        err instanceof TypeError ? "network" : err.code || "generic",
      );
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const field = (name, { as: Tag = "input", ...rest }) => {
    const invalid = Boolean(touched[name] && errors[name]);
    return (
      <div className={`field ${invalid ? "is-invalid" : ""}`}>
        <label htmlFor={`contact-${name}`}>{c.fields[name]}</label>
        <Tag
          id={`contact-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={invalid}
          aria-describedby={invalid ? `contact-${name}-error` : undefined}
          {...rest}
        />
        {invalid && (
          <p id={`contact-${name}-error`} className="field-error">
            {c.errors[name]}
          </p>
        )}
      </div>
    );
  };

  const errorText = {
    network: c.errorNetwork,
    config: c.errorConfig,
    generic: c.errorGeneric,
  }[errorCode];
  const submitLabel = status === "error" ? c.retry : c.submit;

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

        {status === "sent" ? (
          <div className="contact-success" role="status">
            <span className="success-icon" aria-hidden="true">
              ✓
            </span>
            <h3>{c.successTitle}</h3>
            <p>{c.successText.replace("{email}", values.email.trim())}</p>
            <button type="button" className="pill" onClick={reset}>
              {c.again}
            </button>
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={onSubmit}
            noValidate
            aria-busy={status === "sending"}
          >
            {/* Honeypot: hidden from people, bots fill it in */}
            <input
              type="checkbox"
              name="botcheck"
              className="sr-only"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              checked={Boolean(values.botcheck)}
              onChange={(e) =>
                setValues((v) => ({
                  ...v,
                  botcheck: e.target.checked ? "on" : "",
                }))
              }
            />

            <fieldset className="topic-pills">
              <legend className="sr-only">{c.subtitle}</legend>
              {TOPICS.map((id) => (
                <label
                  key={id}
                  className={`pill ${topic === id ? "is-active" : ""}`}
                >
                  <input
                    type="radio"
                    name="topic"
                    value={id}
                    checked={topic === id}
                    onChange={() => setTopic(id)}
                  />
                  {topicLabel(id, lang)}
                </label>
              ))}
            </fieldset>

            <div className="contact-grid">
              <div className="contact-fields">
                {field("name", { type: "text", autoComplete: "name" })}
                {field("email", { type: "email", autoComplete: "email" })}
                {field("message", { as: "textarea", rows: 3 })}

                {status === "error" && (
                  <div className="form-alert" role="alert">
                    <strong>{c.errorTitle}</strong> {errorText} {c.errorDirect}{" "}
                    <a href={`mailto:${Company.email}`}>{Company.email}</a>
                  </div>
                )}

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={status === "sending"}
                  aria-label={status === "sending" ? c.sending : submitLabel}
                  title={submitLabel}
                >
                  {status === "sending" ? (
                    <span className="spinner" aria-hidden="true" />
                  ) : (
                    <LongArrow />
                  )}
                </button>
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
                  <p className="info-label">{c.emailLabel}</p>
                  <a href={`mailto:${Company.email}`} className="info-value">
                    {Company.email}
                  </a>
                </div>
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
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
