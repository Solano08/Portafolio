import type { PointerEvent, ReactNode } from "react";
import { cx } from "../lib/cx";

/** Tarjeta con un foco de luz y un borde brillante que siguen al cursor. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className={cx("spot", className)} onPointerMove={onMove}>
      {children}
    </div>
  );
}
