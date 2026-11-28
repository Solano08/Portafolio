import { startTransition, useEffect, useState, type ReactNode } from "react";
import { whenIdle } from "../lib/idle";

/**
 * Monta su contenido en un momento libre del navegador, uno detrás de otro, para lo que queda fuera de
 * pantalla al cargar: el primer render y el primer layout solo cargan con lo visible.
 */
export function Deferred({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    whenIdle().then(() => active && startTransition(() => setReady(true)));
    return () => {
      active = false;
    };
  }, []);

  return ready ? children : null;
}
