import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { CtaBand } from "../components/CtaBand";
import { Page } from "../components/Page";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";
import { Reveal } from "../components/Reveal";
import { SplitText } from "../components/SplitText";
import { projectCategories, projects, type ProjectCategory } from "../data/site";
import { useApp } from "../lib/app";
import { cx } from "../lib/cx";
import { EASE_OUT } from "../lib/motion";
import "./Projects.css";

type Filter = ProjectCategory | "all";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Projects() {
  const { introDone } = useApp();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<Filter>("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const [settled, setSettled] = useState(false);
  const openedHere = useRef(false);

  // Si se llega con ?p=… (enlace directo), el detalle se abre cuando termina la transición de entrada.
  useEffect(() => {
    if (!introDone) return;
    const id = window.setTimeout(() => setSettled(true), 700);
    return () => window.clearTimeout(id);
  }, [introDone]);

  const selected = projects.find((p) => p.id === params.get("p")) ?? null;
  const active = settled ? selected : null;

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: projects.length };
    for (const p of projects) result[p.category] = (result[p.category] ?? 0) + 1;
    return result;
  }, []);

  const open = useCallback(
    (id: string) => {
      openedHere.current = true;
      setParams({ p: id });
    },
    [setParams],
  );

  const close = useCallback(() => {
    if (openedHere.current) {
      openedHere.current = false;
      navigate(-1);
    } else {
      setParams({}, { replace: true });
    }
  }, [navigate, setParams]);

  const selectFilter = (id: Filter) => {
    setFilter(id);
    setHasFiltered(true);
  };

  // Debe ser un elemento estable: AnimatePresence con `propagate` duplica hijos que cambian
  // mientras la página sale (la vista se re-renderiza al cambiar la URL).
  const modal = useMemo(
    () => active && <ProjectModal key={active.id} project={active} onClose={close} />,
    [active, close],
  );

  return (
    <Page title="Proyectos — David Solano" className="projects">
      <section className="projects-hero">
        <div className="container">
          <div className="projects-hero__top">
            <Reveal mode="enter">
              <span className="label">[ 03 — Proyectos ]</span>
            </Reveal>
            <Reveal mode="enter">
              <span className="label">[ {pad(projects.length)} proyectos ]</span>
            </Reveal>
          </div>
          <SplitText as="h1" mode="enter" className="h-xl projects-hero__title" text="Proyectos que *emergen* a la luz." />
          <div className="projects-hero__bottom">
            <Reveal mode="enter">
              <p className="lead">
                Una selección de sitios, tiendas y aplicaciones construidas con diseño a medida e inteligencia
                artificial. Haz clic en cualquiera para ver los detalles.
              </p>
            </Reveal>
            <Reveal mode="enter">
              <div className="filters" role="group" aria-label="Filtrar proyectos por categoría">
                {projectCategories.map((category) => {
                  const isActive = filter === category.id;
                  const count = counts[category.id] ?? 0;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      className={cx("filter", isActive && "is-active")}
                      aria-pressed={isActive}
                      disabled={count === 0}
                      onClick={() => selectFilter(category.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="filter-pill"
                          className="filter__pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="filter__label">{category.label}</span>
                      <span className="filter__count">{pad(count)}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="projects-list" aria-label="Lista de proyectos">
        <div className="container">
          <ul className="pgrid">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <motion.li
                  key={project.id}
                  layout
                  className={cx("pgrid__item", i % 2 === 1 && "is-offset")}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.35, ease: EASE_OUT } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 1,
                    ease: EASE_OUT,
                    delay: hasFiltered ? i * 0.06 : (i % 2) * 0.12,
                    layout: { type: "spring", stiffness: 240, damping: 32 },
                  }}
                >
                  <ProjectCard project={project} onOpen={open} shared coverHidden={active?.id === project.id} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>

      <CtaBand label="Tu turno" title="¿Tu proyecto será *el siguiente*?" />

      <AnimatePresence propagate>{modal}</AnimatePresence>
    </Page>
  );
}
