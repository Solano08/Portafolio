import { useState } from "react";
import { motion, stagger, type Variants } from "motion/react";
import { site } from "../data/site";
import { useApp } from "../lib/app";
import { EASE_OUT } from "../lib/motion";
import "./HeroTitle.css";

const titleVariants: Variants = {
  initial: {},
  enter: { transition: { delayChildren: stagger(0.055, { startDelay: 0.1 }) } },
};

const charVariants: Variants = {
  initial: { y: "105%", rotateX: -75, opacity: 0 },
  enter: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.4, ease: EASE_OUT } },
};

function Word({ text }: { text: string }) {
  return (
    <span className="ht__word">
      {Array.from(text).map((ch, i) => (
        <motion.span key={i} className="ht__char" variants={charVariants}>
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroTitle() {
  const { labelVisible } = useApp();
  // Una vez dentro, el nombre no se oculta aunque aparezca el texto de la siguiente vista al salir.
  const [revealed, setRevealed] = useState(!labelVisible);
  if (!revealed && !labelVisible) setRevealed(true);

  return (
    <div className="ht">
      <motion.h1
        className="ht__title"
        variants={titleVariants}
        initial="initial"
        animate={revealed ? "enter" : "initial"}
        aria-label={site.name}
      >
        <span className="ht__line">
          <Word text={site.firstName} />
        </span>
        <span className="ht__line">
          <Word text={site.lastName} />
        </span>
      </motion.h1>
    </div>
  );
}
