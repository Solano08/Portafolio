import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { navigation } from "../data/site";
import { usePrefersReducedMotion } from "../lib/hooks";
import { EASE_IN, EASE_OUT } from "../lib/motion";
import "./TransitionLabel.css";

type Label = { key: number; text: string; hold: number };

/** Milisegundos en pantalla antes de salir. Al entrar al sitio se queda más para que se alcance a leer. */
const HOLD = 850;
const INTRO_HOLD = 1600;
const EXIT = 0.5;

function labelFor(pathname: string, hold: number): Label {
  const item = navigation.find((n) => n.path === pathname);
  return { key: performance.now(), text: item?.title ?? "Fuera de órbita", hold };
}

/**
 * Nombre de la vista de destino, visible mientras el horizonte cubre la pantalla.
 * También abre el sitio (ej. «Bienvenido») antes de revelar el contenido.
 */
export function TransitionLabel({ onVisibleChange }: { onVisibleChange: (visible: boolean) => void }) {
  const { pathname } = useLocation();
  const reduced = usePrefersReducedMotion();
  const shownFor = useRef(pathname);
  const [label, setLabel] = useState<Label | null>(() => (reduced ? null : labelFor(pathname, INTRO_HOLD)));

  useEffect(() => {
    if (shownFor.current === pathname) return;
    shownFor.current = pathname;
    if (!reduced) setLabel(labelFor(pathname, HOLD));
  }, [pathname, reduced]);

  useEffect(() => {
    if (label) {
      onVisibleChange(true);
      const timer = window.setTimeout(() => setLabel(null), label.hold);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => onVisibleChange(false), reduced ? 0 : EXIT * 1000);
    return () => window.clearTimeout(timer);
  }, [label, reduced, onVisibleChange]);

  return (
    <AnimatePresence>
      {label && (
        <motion.div
          key={label.key}
          className="tlabel"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.32, duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: EXIT } }}
        >
          <span className="tlabel__mask">
            <motion.span
              className="tlabel__text"
              initial={{ y: "105%" }}
              animate={{ y: "0%", transition: { delay: 0.36, duration: 0.7, ease: EASE_OUT } }}
              exit={{ y: "-105%", transition: { duration: EXIT, ease: EASE_IN } }}
            >
              {label.text}
            </motion.span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
