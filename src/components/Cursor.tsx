import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cx } from "../lib/cx";
import { useFinePointer, usePrefersReducedMotion } from "../lib/hooks";
import "./Cursor.css";

type Mode = "default" | "hover" | "text" | "label";

export function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });

  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursor ?? "");
      } else if (el.closest("input, textarea, select, [contenteditable='true']")) {
        setMode("text");
      } else if (el.closest("a, button, label, summary, [role='button']")) {
        setMode("hover");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    root.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div
      className={cx("cursor", `cursor--${mode}`, visible && "is-visible", pressed && "is-pressed")}
      aria-hidden="true"
    >
      <motion.div className="cursor__ring" style={{ x: ringX, y: ringY }}>
        <span className="cursor__ring-inner">
          <span className="cursor__label">{label}</span>
        </span>
      </motion.div>
      <motion.div className="cursor__dot" style={{ x, y }} />
    </div>
  );
}
