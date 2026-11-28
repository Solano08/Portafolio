import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { CtaBand } from "../components/CtaBand";
import { Deferred } from "../components/Deferred";
import { HeroTitle } from "../components/HeroTitle";
import { ArrowRight, ArrowUpRight, ServiceIcon } from "../components/Icons";
import { LiquidGlass } from "../components/LiquidGlass";
import { Page } from "../components/Page";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { SpotlightCard } from "../components/SpotlightCard";
import { hero, process, projects, services, site } from "../data/site";
import { cx } from "../lib/cx";
import { usePrefersReducedMotion } from "../lib/hooks";
import { fadeUpEnter, groupEnter } from "../lib/motion";
import "./Home.css";

/** Salida del hero al hacer scroll hacia la sección 01: el título se aleja y el resto se desvanece. */
function useHeroExit() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "55%"]);
  const titleScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.84]);
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.6], [1, 0]);
  const titleBlur = useTransform(scrollYProgress, [0.05, 0.6], [0, 10]);
  const titleFilter = useTransform(titleBlur, (b) => (b < 0.1 ? "none" : `blur(${b}px)`));

  const belowY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const belowOpacity = useTransform(scrollYProgress, [0.08, 0.45], [1, 0]);
  const belowPointer = useTransform(belowOpacity, (o) => (o < 0.25 ? "none" : "auto"));

  const cornersOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  if (reduced) return { ref, title: undefined, below: undefined, corners: undefined };
  return {
    ref,
    title: { y: titleY, scale: titleScale, opacity: titleOpacity, filter: titleFilter },
    below: { y: belowY, opacity: belowOpacity, pointerEvents: belowPointer },
    corners: { opacity: cornersOpacity },
  };
}

function Hero() {
  const exit = useHeroExit();

  return (
    <section ref={exit.ref} className="hero" aria-label="Bienvenido">
      <motion.div className="hero__stage" style={exit.title}>
        <div className="hero__title">
          <HeroTitle />
        </div>
      </motion.div>

      <motion.div className="hero__below" style={exit.below}>
        <motion.p className="hero__tagline" variants={fadeUpEnter} custom={0.55}>
          {hero.tagline}
        </motion.p>
        <motion.ul className="pillars" variants={groupEnter}>
          {hero.pillars.map((pillar) => (
            <motion.li key={pillar.title} variants={fadeUpEnter} custom={0.6}>
              <Link to={`/contacto?servicio=${pillar.service}`} className="pillar">
                <span className="pillar__title">{pillar.title}</span>
                <span className="pillar__caption">{pillar.caption}</span>
                <ArrowUpRight className="pillar__arrow" />
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div className="hero__corners" style={exit.corners}>
        <motion.div className="hero__corner hero__corner--left" variants={fadeUpEnter} custom={0.8}>
          <span className="hero__scroll-line" />
          <span className="label">Desliza para explorar</span>
        </motion.div>
        <motion.div className="hero__corner hero__corner--right" variants={fadeUpEnter} custom={0.8}>
          <span className="status-dot" />
          <span className="label">{site.available ? "Disponible para nuevos proyectos" : "Agenda completa"}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Services() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          title="Todo lo que tu marca necesita para *brillar* en internet."
          lead="Diseño, desarrollo y lanzamiento en un solo lugar. Uso inteligencia artificial para acelerar cada etapa sin sacrificar la calidad."
        />
        <ul className="services">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 3) * 0.08}>
              <SpotlightCard className="service">
                <div className="service__top">
                  <span className="service__icon">
                    <LiquidGlass className="service__glass" bezel={11} refraction={-4} frost={2} />
                    <ServiceIcon id={service.id} />
                  </span>
                </div>
                <h3 className="h-md">{service.title}</h3>
                <p className="body">{service.description}</p>
                <ul className="service__features">
                  {service.features.map((feature) => (
                    <li key={feature} className="chip">
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to={`/contacto?servicio=${service.id}`} className="service__link link-underline">
                  Cotizar este servicio
                  <ArrowUpRight className="service__link-icon" />
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setReached(Math.min(process.length, Math.floor(v * process.length + 0.35)));
  });

  return (
    <section className="section">
      <div className="container">
        <SectionHead
          title="De la idea al lanzamiento en *4 pasos*."
          lead="Un proceso claro y transparente: sabrás en todo momento qué estoy haciendo y cuándo estará listo tu proyecto."
        />
        <div className="process" ref={trackRef}>
          <div className="process__line" aria-hidden="true">
            <motion.span className="process__fill" style={{ scaleX: progress }} />
            <motion.span className="process__fill process__fill--v" style={{ scaleY: progress }} />
          </div>
          <ol className="process__steps">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.1} className={cx("step", i < reached && "is-reached")}>
                <span className="step__dot">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="chip">{step.tag}</span>
                <h3 className="h-md">{step.title}</h3>
                <p className="body">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const navigate = useNavigate();
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          title="Trabajo *reciente*."
          lead="Una muestra de lo que puedo construir para ti: sitios, tiendas y aplicaciones listas para crecer."
        />
        <div className="featured">
          {projects.slice(0, 3).map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} onOpen={(id) => navigate(`/proyectos?p=${id}`)} />
            </Reveal>
          ))}
        </div>
        <Reveal className="featured__more">
          <Link to="/proyectos" className="btn btn--ghost btn--lg">
            Ver todos los proyectos
            <ArrowRight className="btn__icon btn__icon--right" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page title="David Solano — Desarrollador de Software & Vibe Coder" className="home">
      <Hero />
      <Deferred>
        <Services />
      </Deferred>
      <Deferred>
        <Process />
      </Deferred>
      <Deferred>
        <Featured />
      </Deferred>
      <Deferred>
        <CtaBand />
      </Deferred>
    </Page>
  );
}
