import { Link } from "react-router";
import { motion } from "motion/react";
import { navigation, site } from "../data/site";
import { EASE_OUT } from "../lib/motion";
import { scrollToTop } from "../lib/smoothScroll";
import { ArrowUp, ArrowUpRight, MapPin, Sparkle } from "./Icons";
import { Logo } from "./Logo";
import { RollText } from "./RollText";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__intro">
            <Logo className="footer__logo" />
            <p className="footer__lead">
              Desarrollo web con IA para marcas que quieren <span className="accent">despegar</span>.
            </p>
            <a href={`mailto:${site.email}`} className="footer__mail link-underline">
              {site.email}
              <ArrowUpRight className="footer__mail-icon" />
            </a>
          </div>

          <nav className="footer__col" aria-label="Navegación secundaria">
            <p className="label">Navegación</p>
            <ul>
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer__link">
                    <RollText text={item.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <p className="label">Redes</p>
            <ul>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer" className="footer__link">
                    <RollText text={social.label} />
                    <ArrowUpRight className="footer__ext" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="label">Ahora mismo</p>
            <ul className="footer__now">
              <li>
                <span className="status-dot" />
                {site.available ? "Disponible para proyectos" : "Agenda completa"}
              </li>
              <li>
                <MapPin className="footer__icon" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <motion.div
        className="footer__brand"
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.span
          variants={{
            hidden: { y: "102%" },
            show: { y: "0%", transition: { duration: 1.5, ease: EASE_OUT } },
          }}
        >
          {site.name}
        </motion.span>
      </motion.div>

      <div className="container footer__bottom">
        <p>
          © {site.year} {site.name}. Todos los derechos reservados.
        </p>
        <p className="footer__made">
          Diseñado y desarrollado con IA <Sparkle className="footer__spark" /> y criterio humano
        </p>
        <button type="button" className="footer__top link-underline" onClick={() => scrollToTop(false)}>
          Volver arriba
          <ArrowUp className="footer__icon" />
        </button>
      </div>
    </footer>
  );
}
