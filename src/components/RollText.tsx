import type { CSSProperties } from "react";
import { cx } from "../lib/cx";

/** Texto que "rueda" letra por letra al pasar el mouse sobre el enlace o botón que lo contiene. */
export function RollText({ text, className }: { text: string; className?: string }) {
  const chars = Array.from(text);
  const row = (clone: boolean) => (
    <span className={cx("roll__row", clone && "roll__row--clone")} aria-hidden="true">
      {chars.map((ch, i) => (
        <span key={i} className="roll__char" style={{ "--i": i } as CSSProperties}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );

  return (
    <span className={cx("roll", className)}>
      <span className="sr-only">{text}</span>
      {row(false)}
      {row(true)}
    </span>
  );
}
