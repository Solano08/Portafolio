import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUpEnter, fadeUpView, viewport } from "../lib/motion";

const tags = {
  div: motion.div,
  p: motion.p,
  li: motion.li,
  span: motion.span,
  section: motion.section,
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: keyof typeof tags;
  /** Retraso extra en segundos (solo en modo "view"). */
  delay?: number;
  /** "enter": anima al entrar a la página. "view": anima al aparecer con el scroll. */
  mode?: "enter" | "view";
};

export function Reveal({ children, className, as = "div", delay = 0, mode = "view" }: RevealProps) {
  const Tag = tags[as] as typeof motion.div;
  if (mode === "enter") {
    return (
      <Tag className={className} variants={fadeUpEnter}>
        {children}
      </Tag>
    );
  }
  return (
    <Tag
      className={className}
      variants={fadeUpView}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      custom={delay}
    >
      {children}
    </Tag>
  );
}
