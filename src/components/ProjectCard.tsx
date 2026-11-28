import { motion } from "motion/react";
import { categoryLabel, type Project } from "../data/site";
import { ArrowUpRight } from "./Icons";
import { ProjectCover } from "./ProjectCover";
import "./ProjectCard.css";

type ProjectCardProps = {
  project: Project;
  onOpen: (id: string) => void;
  /** Activa la transición compartida de la portada hacia el modal. */
  shared?: boolean;
  /** Oculta la portada mientras está "volando" dentro del modal. */
  coverHidden?: boolean;
};

export function ProjectCard({ project, onOpen, shared = false, coverHidden = false }: ProjectCardProps) {
  return (
    <article className="pcard" data-cursor="Ver">
      <button
        type="button"
        className="pcard__hit"
        onClick={() => onOpen(project.id)}
        aria-label={`Ver detalles de ${project.title}`}
      />
      <div className="pcard__media">
        {coverHidden ? (
          <div className="pcard__placeholder" />
        ) : (
          <motion.div
            className="pcard__cover"
            layoutId={shared ? `cover-${project.id}` : undefined}
            style={{ borderRadius: 18 }}
          >
            <ProjectCover project={project} />
          </motion.div>
        )}
        <span className="pcard__badge">{categoryLabel[project.category]}</span>
        <span className="pcard__open">
          <ArrowUpRight />
        </span>
      </div>
      <div className="pcard__meta">
        <div className="pcard__heading">
          <h3 className="pcard__title">{project.title}</h3>
          <span className="label">{project.year}</span>
        </div>
        <p className="pcard__summary">{project.summary}</p>
        <ul className="pcard__tags">
          {project.stack.slice(0, 3).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
