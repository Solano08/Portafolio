import { stagger, type Variants } from "motion/react";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN = [0.7, 0, 0.84, 0] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/**
 * Las vistas usan dos familias de etiquetas:
 * - "initial" → "enter": animaciones al entrar a la página (orquestadas por <Page>).
 * - "hidden" → "show": animaciones al aparecer en pantalla con el scroll.
 * Mantenerlas separadas evita que el "enter" de la página dispare las animaciones de scroll.
 */

export const pageVariants: Variants = {
  initial: {},
  enter: { transition: { delayChildren: stagger(0.08, { startDelay: 0.42 }) } },
  exit: { opacity: 0, y: -48, transition: { duration: 0.55, ease: EASE_IN } },
};

export const fadeUpEnter: Variants = {
  initial: { opacity: 0, y: 36 },
  enter: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_OUT, delay } }),
};

export const fadeUpView: Variants = {
  hidden: { opacity: 0, y: 44 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_OUT, delay } }),
};

export const groupEnter: Variants = {
  initial: {},
  enter: { transition: { delayChildren: stagger(0.045) } },
};

export const groupView: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.045) } },
};

export const wordEnter: Variants = {
  initial: { y: "112%", rotate: 4 },
  enter: { y: "0%", rotate: 0, transition: { duration: 1.05, ease: EASE_OUT } },
};

export const wordView: Variants = {
  hidden: { y: "112%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.05, ease: EASE_OUT } },
};

export const viewport = { once: true, amount: 0.25 } as const;
