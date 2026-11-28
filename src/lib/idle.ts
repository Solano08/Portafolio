/** Ejecuta `callback` cuando el navegador queda libre (o tras `timeout` ms). Devuelve una función para cancelarlo. */
export function onIdle(callback: () => void, timeout = 500): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 32);
  return () => window.clearTimeout(id);
}

let queue = Promise.resolve();

/** Como `onIdle`, pero en fila: cada espera empieza cuando termina la anterior. */
export function whenIdle(): Promise<void> {
  queue = queue.then(() => new Promise<void>((resolve) => onIdle(resolve)));
  return queue;
}
