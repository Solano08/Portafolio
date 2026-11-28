import { useState } from "react";
import { NavLink } from "react-router";
import { motion, stagger, type Variants } from "motion/react";
import { navigation } from "../data/site";
import { cx } from "../lib/cx";
import { EASE_OUT } from "../lib/motion";
import { RollText } from "./RollText";
import "./MainNav.css";

const list: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.06, { startDelay: 0.8 }) } },
};

const item: Variants = {
  hidden: { y: 14, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE_OUT } },
};

/** Navegación principal de escritorio. */
export function MainNav({ ready }: { ready: boolean }) {
  // La luz de la página activa se enciende cuando los enlaces ya están en su sitio: mientras suben
  // desde abajo, el brillo asomaría por debajo del vidrio.
  const [lit, setLit] = useState(false);

  return (
    <nav className={cx("nav", lit && "is-lit")} aria-label="Navegación principal" data-island-part>
      <motion.ul
        className="nav__list"
        variants={list}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        onAnimationComplete={(definition) => definition === "show" && setLit(true)}
      >
        {navigation.map((entry) => (
          <motion.li key={entry.path} variants={item}>
            <NavLink
              to={entry.path}
              end={entry.path === "/"}
              className={({ isActive }) => cx("nav__link", isActive && "is-active")}
            >
              {({ isActive }) => (
                <>
                  <RollText text={entry.label} />
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="nav__indicator"
                      transition={{ duration: 0.7, ease: EASE_OUT }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </motion.li>
        ))}
      </motion.ul>
    </nav>
  );
}
