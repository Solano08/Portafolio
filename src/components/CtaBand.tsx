import { useId } from "react";
import { Link } from "react-router";
import { site } from "../data/site";
import { ArrowUpRight } from "./Icons";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";
import "./CtaBand.css";

type CtaBandProps = {
  label?: string;
  title?: string;
};

export function CtaBand({
  label = "¿Empezamos?",
  title = "¿Tienes una idea en mente? *Hagámosla realidad.*",
}: CtaBandProps) {
  const pathId = useId();

  return (
    <section className="cta section">
      <div className="container cta__inner">
        <Reveal>
          <span className="label">{label}</span>
        </Reveal>
        <SplitText as="h2" className="h-xl cta__title" text={title} />
        <Reveal className="cta__actions" delay={0.2}>
          <Magnetic strength={0.3}>
            <Link to="/contacto" className="orb" data-cursor="Hablemos" aria-label="Iniciar un proyecto: ir a contacto">
              <svg className="orb__ring" viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <path id={pathId} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text>
                  <textPath href={`#${pathId}`} textLength={500} lengthAdjust="spacing">
                    INICIA TU PROYECTO EL DIA DE HOY
                  </textPath>
                </text>
              </svg>
              <span className="orb__core">
                <ArrowUpRight className="orb__arrow" />
              </span>
            </Link>
          </Magnetic>
          <p className="cta__note">
            <span className="status-dot" />
            Respuesta en {site.responseTime} · Sin compromiso
          </p>
        </Reveal>
      </div>
    </section>
  );
}
