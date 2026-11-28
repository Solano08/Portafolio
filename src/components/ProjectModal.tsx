import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import { motion, stagger, type Variants } from "motion/react";
import { categoryLabel, type Project } from "../data/site";
import { EASE_IN, EASE_OUT } from "../lib/motion";
import { lockScroll } from "../lib/smoothScroll";
import { ArrowUpRight, Check, Close } from "./Icons";
import { ProjectCover } from "./ProjectCover";
import "./ProjectModal.css";

const bodyVariants: Variants = {
  hidden: { transition: { duration: 0.2 } },
  show: { transition: { delayChildren: stagger(0.06, { startDelay: 0.3 }) } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, transition: { duration: 0.3, ease: EASE_IN } },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `proyecto-${project.id}`;

  useEffect(() => {
    lockScroll(true);
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="pmodal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-lenis-prevent
      layoutScroll
    >
      <motion.div
        className="pmodal__backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.15 } }}
        transition={{ duration: 0.5 }}
      />

      <div className="pmodal__panel" ref={panelRef}>
        <motion.div
          className="pmodal__surface"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.4, ease: EASE_IN } }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        />

        <motion.button
          ref={closeRef}
          type="button"
          className="pmodal__close"
          onClick={onClose}
          aria-label="Cerrar"
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0, transition: { delay: 0.3, duration: 0.6, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <Close />
        </motion.button>

        <div className="pmodal__media">
          <motion.div
            className="pmodal__cover"
            layoutId={`cover-${project.id}`}
            style={{ borderRadius: 18 }}
            transition={{ type: "spring", stiffness: 210, damping: 30 }}
          >
            <ProjectCover project={project} />
          </motion.div>

          <motion.dl
            className="pmodal__facts"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.8, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <div>
              <dt className="label">Rol</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="label">Año</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="label">Categoría</dt>
              <dd>{categoryLabel[project.category]}</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div className="pmodal__body" variants={bodyVariants} initial="hidden" animate="show" exit="hidden">
          <motion.span className="label label--blue" variants={itemVariants}>
            [ {categoryLabel[project.category]} · {project.year} ]
          </motion.span>
          <motion.h2 id={titleId} className="h-lg pmodal__title" variants={itemVariants}>
            {project.title}
          </motion.h2>
          <motion.p className="lead" variants={itemVariants}>
            {project.description}
          </motion.p>

          <motion.div className="pmodal__group" variants={itemVariants}>
            <p className="label">Tecnologías</p>
            <ul className="pmodal__stack">
              {project.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="pmodal__group" variants={itemVariants}>
            <p className="label">Puntos clave</p>
            <ul className="pmodal__highlights">
              {project.highlights.map((item) => (
                <li key={item}>
                  <Check className="pmodal__check" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="pmodal__actions" variants={itemVariants}>
            <Link to={`/contacto?servicio=${project.service}`} className="btn btn--primary">
              Quiero algo similar
              <ArrowUpRight className="btn__icon btn__icon--diag" />
            </Link>
            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer" className="btn btn--ghost">
                Ver sitio en vivo
                <ArrowUpRight className="btn__icon btn__icon--diag" />
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>,
    document.body,
  );
}
