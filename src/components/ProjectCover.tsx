import type { CSSProperties } from "react";
import type { Project } from "../data/site";
import "./ProjectCover.css";

const CHART_LINE = "M0 48 C 18 44, 26 30, 44 32 S 70 46, 88 34 S 118 12, 136 18 S 168 30, 184 14 L 200 8";

function Landing({ project }: { project: Project }) {
  return (
    <div className="cv cv-landing">
      <div className="cv-nav">
        <span className="cv-logo" />
        <span className="cv-links">
          <i />
          <i />
          <i />
        </span>
        <span className="cv-btn cv-btn--solid" />
      </div>
      <div className="cv-landing__hero">
        <div className="cv-landing__copy">
          <span className="cv-kicker">Agencia creativa</span>
          <strong className="cv-title">{project.title}</strong>
          <span className="cv-lines">
            <i />
            <i className="is-short" />
          </span>
          <span className="cv-ctas">
            <span className="cv-btn cv-btn--solid" />
            <span className="cv-btn" />
          </span>
        </div>
        <span className="cv-landing__orb" />
      </div>
    </div>
  );
}

function Shop() {
  return (
    <div className="cv cv-shop">
      <div className="cv-nav">
        <span className="cv-logo" />
        <span className="cv-links">
          <i />
          <i />
          <i />
        </span>
        <span className="cv-cart" />
      </div>
      <div className="cv-shop__banner">
        <strong className="cv-title cv-title--sm">Café de origen</strong>
        <span className="cv-btn cv-btn--solid" />
      </div>
      <div className="cv-shop__grid">
        {["$24", "$19", "$32"].map((price) => (
          <div key={price} className="cv-product">
            <span className="cv-thumb" />
            <i />
            <i className="is-short" />
            <span className="cv-price">{price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="cv cv-dash">
      <aside className="cv-dash__side">
        <span className="cv-logo" />
        <i />
        <i />
        <i />
        <i />
      </aside>
      <div className="cv-dash__main">
        <div className="cv-dash__stats">
          {["82%", "1.240", "36"].map((v) => (
            <div key={v} className="cv-stat">
              <i />
              <strong>{v}</strong>
            </div>
          ))}
        </div>
        <div className="cv-dash__chart">
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
            <path className="cv-area" d={`${CHART_LINE} L 200 60 L 0 60 Z`} />
            <path className="cv-line" d={CHART_LINE} />
          </svg>
        </div>
        <div className="cv-dash__bars">
          {[42, 64, 38, 80, 56, 92, 70, 48].map((h, i) => (
            <span key={i} style={{ "--h": `${h}%` } as CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Chat({ project }: { project: Project }) {
  return (
    <div className="cv cv-chat">
      <div className="cv-chat__head">
        <span className="cv-avatar" />
        <strong>{project.title}</strong>
        <span className="cv-online" />
      </div>
      <div className="cv-msg cv-msg--bot">Hola, soy tu asistente legal. ¿En qué puedo ayudarte?</div>
      <div className="cv-msg cv-msg--user">¿Cuánto tarda un trámite de divorcio?</div>
      <div className="cv-msg cv-msg--bot cv-msg--lines">
        <i />
        <i />
        <i className="is-short" />
      </div>
      <div className="cv-chat__input">
        <span>Escribe tu pregunta…</span>
        <span className="cv-send" />
      </div>
    </div>
  );
}

function Listings() {
  return (
    <div className="cv cv-listings">
      <div className="cv-listings__list">
        {[0, 1, 2].map((i) => (
          <div key={i} className="cv-listing">
            <span className="cv-thumb" />
            <span className="cv-lines">
              <i />
              <i className="is-short" />
            </span>
          </div>
        ))}
      </div>
      <div className="cv-listings__map">
        {[
          [22, 30],
          [58, 22],
          [44, 58],
          [74, 66],
          [30, 76],
        ].map(([x, y], i) => (
          <span key={i} className="cv-pin" style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
      </div>
    </div>
  );
}

function Booking() {
  const active = new Set([9, 10, 16, 17, 23]);
  return (
    <div className="cv cv-booking">
      <div className="cv-booking__cal">
        <strong className="cv-title cv-title--xs">Octubre</strong>
        <div className="cv-days">
          {Array.from({ length: 35 }, (_, i) => (
            <span key={i} className={i === 17 ? "is-selected" : active.has(i) ? "is-available" : undefined} />
          ))}
        </div>
      </div>
      <div className="cv-booking__slots">
        <strong className="cv-title cv-title--xs">Horarios</strong>
        {["09:00", "10:30", "15:00", "17:30"].map((t, i) => (
          <span key={t} className={i === 1 ? "cv-slot is-selected" : "cv-slot"}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectCover({ project }: { project: Project }) {
  const { cover } = project;
  const style = { "--accent": cover.accent, "--accent-2": cover.accent2 } as CSSProperties;

  if (project.image) {
    return (
      <div className="cover cover--image" style={style}>
        <img src={project.image} alt="" loading="lazy" className="cover__img" />
      </div>
    );
  }

  return (
    <div className={`cover cover--${cover.kind}`} style={style} aria-hidden="true">
      <span className="cover__glow" />
      <div className="cover__window">
        <div className="cover__bar">
          <i />
          <i />
          <i />
          <span className="cover__url">{cover.domain}</span>
        </div>
        <div className="cover__body">
          {cover.kind === "landing" && <Landing project={project} />}
          {cover.kind === "shop" && <Shop />}
          {cover.kind === "dashboard" && <Dashboard />}
          {cover.kind === "chat" && <Chat project={project} />}
          {cover.kind === "listings" && <Listings />}
          {cover.kind === "booking" && <Booking />}
        </div>
      </div>
    </div>
  );
}
