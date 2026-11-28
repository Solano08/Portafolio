import { useRef, type PointerEvent } from "react";
import { Link } from "react-router";
import { motion, useSpring } from "motion/react";
import { CountUp } from "../components/CountUp";
import { CtaBand } from "../components/CtaBand";
import { ArrowRight, ArrowUpRight, Sparkle } from "../components/Icons";
import { Logo } from "../components/Logo";
import { Page } from "../components/Page";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { SplitText } from "../components/SplitText";
import { about, site } from "../data/site";
import "./About.css";

const pad = (n: number) => String(n).padStart(2, "0");

function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, { stiffness: 140, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="profile"
      style={{ rotateX, rotateY }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {site.photo ? (
        <img className="profile__photo" src={site.photo} alt={`Retrato de ${site.name}`} />
      ) : (
        <div className="profile__visual" aria-hidden="true">
          <span className="profile__orbit profile__orbit--1">
            <i />
          </span>
          <span className="profile__orbit profile__orbit--2">
            <i />
          </span>
          <span className="profile__orbit profile__orbit--3">
            <i />
          </span>
          <Logo className="profile__logo" />
        </div>
      )}
      <span className="profile__planet" aria-hidden="true" />
      <div className="profile__top">
        <span className="label">[ DS ]</span>
        <span className="label">{site.year}</span>
      </div>
      <div className="profile__bottom">
        <div>
          <p className="profile__name">{site.name}</p>
          <p className="profile__role">
            {site.role} · {site.alias}
          </p>
        </div>
        <span className="profile__status">
          <span className="status-dot" />
          {site.available ? "Disponible" : "Agenda llena"}
        </span>
      </div>
    </motion.div>
  );
}

function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container about-hero__grid">
        <div className="about-hero__copy">
          <Reveal mode="enter">
            <span className="label">[ 02 — Sobre mí ]</span>
          </Reveal>
          <SplitText as="h1" mode="enter" className="h-xl about-hero__title" text={about.heading} />
          <Reveal mode="enter">
            <p className="lead">{about.intro}</p>
          </Reveal>
          <Reveal mode="enter" className="about-hero__actions">
            <Link to="/proyectos" className="btn btn--primary btn--lg">
              Ver proyectos
              <ArrowRight className="btn__icon btn__icon--right" />
            </Link>
            <Link to="/contacto" className="btn btn--ghost btn--lg">
              Hablemos
              <ArrowUpRight className="btn__icon btn__icon--diag" />
            </Link>
          </Reveal>
        </div>
        <Reveal mode="enter" className="about-hero__card">
          <ProfileCard />
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section">
      <div className="container story">
        <div className="story__aside">
          <Reveal>
            <span className="label">[ Mi historia ]</span>
          </Reveal>
          <SplitText as="h2" className="h-lg" text="Del código tradicional a la *era de la IA*." />
        </div>
        <div className="story__body">
          {about.story.map((paragraph, i) => (
            <Reveal as="p" key={i} className="story__p" delay={i * 0.08}>
              {paragraph}
            </Reveal>
          ))}
          <Reveal className="story__sign">
            <span className="accent">{site.name}</span>
            <span className="label">{site.role}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats" aria-label="Cifras">
      <div className="container">
        <ul className="stats__grid">
          {about.stats.map((stat, i) => (
            <Reveal as="li" key={stat.label} delay={i * 0.08} className="stat">
              <span className="stat__value">
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </span>
              <span className="stat__label">{stat.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Vibe() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead index="01" label="Mi método" title={about.vibe.heading} lead={about.vibe.text} />
        <ol className="vibe">
          {about.vibe.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="vibe__step">
              <span className="vibe__num">{pad(i + 1)}</span>
              <h3 className="h-md">{step.title}</h3>
              <p className="body">{step.description}</p>
            </Reveal>
          ))}
        </ol>
        <ul className="benefits">
          {about.benefits.map((benefit, i) => (
            <Reveal as="li" key={benefit.title} delay={i * 0.06} className="benefit">
              <Sparkle className="benefit__icon" />
              <div>
                <h3 className="benefit__title">{benefit.title}</h3>
                <p className="body">{benefit.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          index="02"
          label="Stack"
          title="Herramientas y *tecnologías*."
          lead="Trabajo con el stack moderno que usan las startups más rápidas del mundo, potenciado por las mejores herramientas de inteligencia artificial."
        />
        <div className="stack">
          {about.stack.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.06} className="stack__group">
              <div className="stack__head">
                <span className="label">{pad(i + 1)}</span>
                <h3 className="h-md">{group.group}</h3>
              </div>
              <ul className="stack__items">
                {group.items.map((item) => (
                  <li key={item} className="stack__item">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead index="03" label="Valores" title="Cómo *trabajo* contigo." />
        <ol className="principles">
          {about.principles.map((principle, i) => (
            <Reveal as="li" key={principle.title} delay={i * 0.05} className="principle">
              <span className="principle__num">{pad(i + 1)}</span>
              <h3 className="principle__title">{principle.title}</h3>
              <p className="body principle__text">{principle.description}</p>
              <ArrowUpRight className="principle__icon" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <Page title="Sobre mí — David Solano" className="about">
      <AboutHero />
      <Story />
      <Stats />
      <Vibe />
      <Stack />
      <Principles />
      <CtaBand label="Trabajemos juntos" title="Tu próxima gran idea merece *despegar*." />
    </Page>
  );
}
