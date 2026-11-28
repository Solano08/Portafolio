import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Plus,
  SocialGlyph,
  WhatsApp,
} from "../components/Icons";
import { Page } from "../components/Page";
import { Reveal } from "../components/Reveal";
import { SplitText } from "../components/SplitText";
import { contact, site } from "../data/site";
import { cx } from "../lib/cx";
import { EASE_OUT } from "../lib/motion";
import "./Contact.css";

type FormState = {
  name: string;
  email: string;
  company: string;
  type: string;
  budget: string;
  timeline: string;
  message: string;
};

type FieldName = "name" | "email" | "type" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: FormState = { name: "", email: "", company: "", type: "", budget: "", timeline: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MAX = 1000;
const pad = (n: number) => String(n).padStart(2, "0");

const typeLabel = (id: string) => contact.projectTypes.find((t) => t.id === id)?.label ?? "";

const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Cuéntame tu nombre.";
  if (!EMAIL_RE.test(form.email.trim())) errors.email = "Necesito un correo válido para responderte.";
  if (!form.type) errors.type = "Elige el tipo de proyecto.";
  if (form.message.trim().length < 10) errors.message = "Cuéntame un poco más sobre tu idea (mínimo 10 caracteres).";
  return errors;
}

function summary(form: FormState) {
  const details = [
    `Nombre: ${form.name.trim()}`,
    `Correo: ${form.email.trim()}`,
    form.company.trim() ? `Empresa: ${form.company.trim()}` : null,
    `Tipo de proyecto: ${typeLabel(form.type)}`,
    form.budget ? `Presupuesto: ${form.budget}` : null,
    form.timeline ? `Plazo: ${form.timeline}` : null,
  ].filter(Boolean);
  return `${details.join("\n")}\n\nMensaje:\n${form.message.trim()}`;
}

function whatsappText(form: FormState) {
  const kind = typeLabel(form.type);
  const intro = `¡Hola David! Soy ${form.name.trim() || "…"}${kind ? ` y me interesa un proyecto de tipo "${kind}"` : ""}.`;
  return form.message.trim() ? `${intro}\n\n${form.message.trim()}` : intro;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          className="field__error"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

type ChoiceGroupProps = {
  legend: string;
  name: keyof FormState;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
};

function ChoiceGroup({ legend, name, options, value, onChange, required, error }: ChoiceGroupProps) {
  const errorId = useId();
  return (
    <fieldset className="field" aria-describedby={error ? errorId : undefined}>
      <legend className="field__label">
        <span>
          {legend}
          {required && <span className="field__req"> *</span>}
        </span>
      </legend>
      <div className="choices">
        {options.map((option) => (
          <label key={option.value} className="choice">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function ContactForm() {
  const [params] = useSearchParams();
  const [form, setForm] = useState<FormState>(() => {
    const requested = params.get("servicio") ?? "";
    return { ...EMPTY, type: contact.projectTypes.some((t) => t.id === requested) ? requested : "" };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const formRef = useRef<HTMLFormElement>(null);
  const ids = { name: useId(), email: useId(), company: useId(), message: useId(), errors: useId() };

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onInput = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    update(key, e.target.value);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("_gotcha")) {
      setStatus("sent");
      return;
    }

    const found = validate(form);
    setErrors(found);
    const firstInvalid = (["name", "email", "type", "message"] as const).find((k) => found[k]);
    if (firstInvalid) {
      animate(scope.current, { x: [0, -12, 10, -7, 5, 0] }, { duration: 0.5 });
      const target =
        firstInvalid === "type"
          ? formRef.current?.querySelector<HTMLInputElement>('input[name="type"]')
          : document.getElementById(ids[firstInvalid]);
      target?.focus();
      return;
    }

    if (!site.formEndpoint) {
      const subject = `Nuevo proyecto: ${typeLabel(form.type)} — ${form.name.trim()}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(form))}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          type: typeLabel(form.type),
          budget: form.budget,
          timeline: form.timeline,
          message: form.message.trim(),
        }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setStatus("idle");
  };

  const firstName = form.name.trim().split(/\s+/)[0];

  return (
    <div className="contact-card glass">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            className="sent"
            role="status"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <svg className="sent__check" viewBox="0 0 52 52" aria-hidden="true">
              <motion.circle
                cx="26"
                cy="26"
                r="24"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
              />
              <motion.path
                d="M15 27l7 7 15-16"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 0.5, ease: EASE_OUT }}
              />
            </svg>
            <h2 className="h-md">
              ¡Gracias{firstName ? `, ${firstName}` : ""}! <span className="accent">Mensaje listo.</span>
            </h2>
            <p className="body">
              {site.formEndpoint
                ? `Recibí tu mensaje. Te responderé en ${site.responseTime} con los siguientes pasos.`
                : `Se abrió tu aplicación de correo con el mensaje preparado: solo tienes que enviarlo. Te responderé en ${site.responseTime}.`}
            </p>
            <div className="sent__actions">
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Enviar otro mensaje
              </button>
              <a href={whatsappLink(whatsappText(form))} target="_blank" rel="noreferrer" className="btn btn--ghost">
                <WhatsApp className="btn__icon" />
                Seguir por WhatsApp
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            className="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <div ref={scope} className="form__fields">
              <div className="form__head">
                <span className="label label--blue">[ Formulario ]</span>
                <p className="form__hint">
                  Los campos con <span className="field__req">*</span> son obligatorios
                </p>
              </div>

              <div className="form__row">
                <div className="field">
                  <label className="field__label" htmlFor={ids.name}>
                    <span>
                      Nombre<span className="field__req"> *</span>
                    </span>
                  </label>
                  <input
                    id={ids.name}
                    className="input"
                    name="name"
                    autoComplete="name"
                    placeholder="¿Cómo te llamas?"
                    value={form.name}
                    onChange={onInput("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                  />
                  <FieldError id={`${ids.name}-error`} message={errors.name} />
                </div>
                <div className="field">
                  <label className="field__label" htmlFor={ids.email}>
                    <span>
                      Correo<span className="field__req"> *</span>
                    </span>
                  </label>
                  <input
                    id={ids.email}
                    className="input"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="tu@correo.com"
                    value={form.email}
                    onChange={onInput("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                  />
                  <FieldError id={`${ids.email}-error`} message={errors.email} />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor={ids.company}>
                  <span>Empresa o marca</span>
                  <span className="field__optional">Opcional</span>
                </label>
                <input
                  id={ids.company}
                  className="input"
                  name="company"
                  autoComplete="organization"
                  placeholder="Nombre de tu negocio o proyecto"
                  value={form.company}
                  onChange={onInput("company")}
                />
              </div>

              <ChoiceGroup
                legend="¿Qué necesitas?"
                name="type"
                required
                options={contact.projectTypes.map((t) => ({ value: t.id, label: t.label }))}
                value={form.type}
                onChange={(v) => update("type", v)}
                error={errors.type}
              />
              <ChoiceGroup
                legend="Presupuesto estimado (USD)"
                name="budget"
                options={contact.budgets.map((b) => ({ value: b, label: b }))}
                value={form.budget}
                onChange={(v) => update("budget", v)}
              />
              <ChoiceGroup
                legend="¿Para cuándo lo necesitas?"
                name="timeline"
                options={contact.timelines.map((t) => ({ value: t, label: t }))}
                value={form.timeline}
                onChange={(v) => update("timeline", v)}
              />

              <div className="field">
                <label className="field__label" htmlFor={ids.message}>
                  <span>
                    Cuéntame sobre tu proyecto<span className="field__req"> *</span>
                  </span>
                  <span className="field__optional">
                    {form.message.length}/{MESSAGE_MAX}
                  </span>
                </label>
                <textarea
                  id={ids.message}
                  className="input input--area"
                  name="message"
                  rows={5}
                  maxLength={MESSAGE_MAX}
                  placeholder="¿Qué quieres construir? ¿Tienes referencias, fechas o funcionalidades en mente?"
                  value={form.message}
                  onChange={onInput("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${ids.message}-error` : undefined}
                />
                <FieldError id={`${ids.message}-error`} message={errors.message} />
              </div>

              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />

              <AnimatePresence initial={false}>
                {status === "error" && (
                  <motion.p
                    className="form__alert"
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a{" "}
                    <a href={`mailto:${site.email}`} className="link-underline">
                      {site.email}
                    </a>
                    .
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="form__actions">
                <button type="submit" className="btn btn--primary btn--lg" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Enviando…
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <ArrowUpRight className="btn__icon btn__icon--diag" />
                    </>
                  )}
                </button>
                <a
                  href={whatsappLink(whatsappText(form))}
                  target="_blank"
                  rel="noreferrer"
                  className="form__wa link-underline"
                >
                  <WhatsApp className="form__wa-icon" />o escríbeme por WhatsApp
                </a>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Channels() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <aside className="contact-aside">
      <Reveal mode="enter" className="channels glass">
        <span className="label">[ Escríbeme directo ]</span>
        <div className="channel">
          <a href={`mailto:${site.email}`} className="channel__main">
            <span className="channel__icon">
              <Mail />
            </span>
            <span className="channel__text">
              <span className="channel__label">Correo</span>
              <span className="channel__value">{site.email}</span>
            </span>
          </a>
          <button type="button" className="channel__copy" onClick={copyEmail} aria-live="polite">
            {copied ? <Check /> : <Copy />}
            <span>{copied ? "¡Copiado!" : "Copiar"}</span>
          </button>
        </div>
        <div className="channel">
          <a
            href={whatsappLink("¡Hola David! Vi tu portafolio y me gustaría hablar sobre un proyecto.")}
            target="_blank"
            rel="noreferrer"
            className="channel__main"
          >
            <span className="channel__icon channel__icon--wa">
              <WhatsApp />
            </span>
            <span className="channel__text">
              <span className="channel__label">WhatsApp</span>
              <span className="channel__value">Respuesta más rápida</span>
            </span>
            <ArrowUpRight className="channel__arrow" />
          </a>
        </div>
        <ul className="channels__socials">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className="social-btn">
                <SocialGlyph icon={social.icon} />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal mode="enter" className="availability glass">
        <p className="availability__status">
          <span className="status-dot" />
          {site.available ? "Disponible para nuevos proyectos" : "Agenda completa por ahora"}
        </p>
        <ul className="availability__list">
          <li>
            <MapPin />
            <span>{site.location}</span>
          </li>
          <li>
            <Mail />
            <span>Respuesta en {site.responseTime}</span>
          </li>
        </ul>
      </Reveal>

      <Reveal mode="enter" className="next-steps">
        <span className="label">[ Qué pasa después ]</span>
        <ol>
          {contact.nextSteps.map((step, i) => (
            <li key={step.title}>
              <span className="next-steps__num">{pad(i + 1)}</span>
              <div>
                <h3 className="next-steps__title">{step.title}</h3>
                <p className="body">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </aside>
  );
}

function FaqItem({ q, a, index, open, onToggle }: { q: string; a: string; index: number; open: boolean; onToggle: () => void }) {
  const panelId = useId();
  return (
    <Reveal className={cx("faq-item", open && "is-open")} delay={index * 0.05}>
      <h3>
        <button type="button" className="faq-item__q" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          <span className="faq-item__num">{pad(index + 1)}</span>
          <span className="faq-item__text">{q}</span>
          <span className="faq-item__icon">
            <Plus />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            className="faq-item__a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <p className="body">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="container faq">
        <div className="faq__aside">
          <Reveal>
            <span className="label">[ Preguntas frecuentes ]</span>
          </Reveal>
          <SplitText as="h2" className="h-lg" text="Resolvamos tus *dudas*." />
          <Reveal as="p" className="body faq__note" delay={0.1}>
            ¿No encuentras tu pregunta? Escríbeme a{" "}
            <a href={`mailto:${site.email}`} className="link-underline">
              {site.email}
            </a>{" "}
            y te respondo en {site.responseTime}.
          </Reveal>
        </div>
        <div className="faq__list">
          {contact.faq.map((item, i) => (
            <FaqItem
              key={item.q}
              q={item.q}
              a={item.a}
              index={i}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <Page title="Contacto — David Solano" className="contact">
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero__brackets">
            <Reveal mode="enter">
              <span className="label">[ 04 — Contacto ]</span>
            </Reveal>
            <Reveal mode="enter">
              <span className="contact-hero__brand">{site.name}</span>
            </Reveal>
            <Reveal mode="enter">
              <span className="label">[ {site.year} ]</span>
            </Reveal>
          </div>
          <div className="contact-hero__main">
            <Reveal mode="enter" className="contact-hero__arrow">
              <ArrowDownLeft />
            </Reveal>
            <SplitText as="h1" mode="enter" className="h-xl contact-hero__title" text={contact.heading} />
          </div>
          <Reveal mode="enter">
            <p className="lead contact-hero__intro">{contact.intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="contact-main" aria-label="Formulario y canales de contacto">
        <div className="container contact-grid">
          <Reveal mode="enter">
            <ContactForm />
          </Reveal>
          <Channels />
        </div>
      </section>

      <Faq />
    </Page>
  );
}
