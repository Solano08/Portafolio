import { Fragment, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { cx } from "../lib/cx";
import { onIdle } from "../lib/idle";
import "./LiquidGlass.css";

type ChromiumNavigator = Navigator & { userAgentData?: { brands: { brand: string }[] }; deviceMemory?: number };

/**
 * Solo Chromium renderiza filtros SVG dentro de `backdrop-filter`; el resto conserva el vidrio esmerilado.
 * El filtro se recalcula en cada cuadro del scroll, así que los equipos modestos también se quedan con el esmerilado.
 */
function supportsRefraction() {
  const nav = navigator as ChromiumNavigator;
  const chromium = nav.userAgentData?.brands.some((b) => b.brand === "Chromium") ?? false;
  return chromium && (nav.deviceMemory ?? 8) >= 4 && nav.hardwareConcurrency >= 4;
}

/**
 * Mapa de desplazamiento de un rectángulo redondeado: dentro del canto cada píxel toma el fondo
 * desde más afuera, siguiendo la normal del borde, así el entorno se comprime y se curva en el canto
 * como en una lente. Hacia afuera la correspondencia nunca se pliega, por fuerte que sea.
 * R codifica el desplazamiento en x y G en y (128 es "sin desplazamiento"); B marca qué tan nítido
 * queda cada píxel. Solo la franja que más se curva queda nítida: donde el fondo casi no se deforma
 * se leería tal cual, así que ahí manda el esmerilado.
 * El mapa es simétrico: se calcula un cuadrante y se refleja en los otros tres.
 */
function drawDisplacementMap(width: number, height: number, radius: number, bezel: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  // En CPU: un canvas acelerado tendría que subir los píxeles a la GPU y volver a leerlos para el PNG.
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const image = ctx.createImageData(width, height);
  const { data } = image;
  const hx = width / 2;
  const hy = height / 2;
  const r = Math.min(radius, hx, hy);

  const write = (x: number, y: number, dx: number, dy: number, sharp: number) => {
    const i = (y * width + x) * 4;
    data[i] = 128 + dx;
    data[i + 1] = 128 + dy;
    data[i + 2] = sharp;
    data[i + 3] = 255;
  };

  for (let y = 0; y < Math.ceil(height / 2); y++) {
    const qy = r - y - 0.5;
    for (let x = 0; x < Math.ceil(width / 2); x++) {
      const qx = r - x - 0.5;
      let nx = 0;
      let ny = 0;
      let inside: number;
      if (qx > 0 && qy > 0) {
        const len = Math.sqrt(qx * qx + qy * qy);
        inside = r - len;
        nx = qx / len;
        ny = qy / len;
      } else if (qx > qy) {
        inside = r - qx;
        nx = 1;
      } else {
        inside = r - qy;
        ny = 1;
      }
      const t = 1 - Math.min(Math.max(inside / bezel, 0), 1);
      const strength = t * t;
      // Con tamaño impar, la fila o columna central no se desplaza en su eje.
      const dx = x * 2 + 1 === width ? 0 : nx * strength * 127;
      const dy = y * 2 + 1 === height ? 0 : ny * strength * 127;
      const sharp = strength * strength * 255;
      // En el cuadrante superior izquierdo el fondo se toma hacia arriba y a la izquierda.
      write(x, y, -dx, -dy, sharp);
      write(width - 1 - x, y, dx, -dy, sharp);
      write(x, height - 1 - y, -dx, dy, sharp);
      write(width - 1 - x, height - 1 - y, dx, dy, sharp);
    }
  }

  ctx.putImageData(image, 0, 0);
  return encode(canvas);
}

/** `toDataURL` comprime el PNG en el hilo principal y puede costar un cuadro; `toBlob` lo hace aparte. */
async function encode(canvas: HTMLCanvasElement) {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve));
  if (!blob) return canvas.toDataURL();
  return new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}

/** Se decodifica antes de entregarlo para que el filtro nunca use un mapa a medio cargar. */
async function decoded(href: string) {
  const preload = new Image();
  preload.src = href;
  await preload.decode().catch(() => undefined);
  return href;
}

const maps = new Map<string, Promise<string>>();

/** Las superficies iguales (como varias tarjetas) comparten mapa. */
function displacementMap(width: number, height: number, radius: number, bezel: number) {
  const key = `${width}x${height}:${radius}:${bezel}`;
  let map = maps.get(key);
  if (!map) {
    map = drawDisplacementMap(width, height, radius, bezel).then(decoded);
    maps.set(key, map);
    if (maps.size > 8) maps.delete(maps.keys().next().value!);
  }
  return map;
}

/** El radio sale del CSS para que la refracción siga exactamente el borde visible. */
function cornerRadius(el: HTMLElement, width: number, height: number) {
  const value = getComputedStyle(el).borderTopLeftRadius;
  const radius = parseFloat(value) || 0;
  return value.endsWith("%") ? (radius / 100) * Math.min(width, height) : radius;
}

const defsStyle: CSSProperties = { position: "absolute", width: 0, height: 0, overflow: "hidden", pointerEvents: "none" };

/** Cada canal se desplaza un poco distinto para que el canto descomponga la luz como un prisma. */
const channels = [
  { name: "r", spread: 1, matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "g", spread: 0.93, matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { name: "b", spread: 0.86, matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
];

/**
 * Superficie de vidrio líquido: el canto refracta el fondo con aberración cromática, el interior lo
 * esmerila y un aro especular marca el borde. Cada uso define su forma, tinte, el brillo del aro
 * (`--glass-rim`) y el desenfoque de respaldo para navegadores sin refracción.
 */
export function LiquidGlass({
  className,
  bezel = 16,
  refraction = 12,
  frost = 9,
}: {
  className?: string;
  /** Ancho del canto que refracta, en px. */
  bezel?: number;
  /**
   * Desplazamiento máximo del fondo justo en el borde, en px. Positivo: el canto comprime lo que rodea
   * la superficie. Negativo: amplía lo que hay debajo, útil cuando alrededor no hay nada que refractar;
   * en ese sentido debe quedarse por debajo de la mitad de `bezel` o el canto se pliega.
   */
  refraction?: number;
  /** Desenfoque del interior, en px. */
  frost?: number;
}) {
  const id = `liquid-glass-${useId().replace(/[^\w-]/g, "")}`;
  const glassRef = useRef<HTMLSpanElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const glass = glassRef.current;
    const map = mapRef.current;
    if (!glass || !map || !supportsRefraction()) return;

    let size = "";
    let cancelPending = () => {};
    let active = true;

    const regenerate = async (width: number, height: number) => {
      const key = `${width}x${height}`;
      if (key === size) return;
      size = key;
      const href = await displacementMap(width, height, cornerRadius(glass, width, height), bezel);
      if (!active || key !== size) return;
      map.setAttribute("href", href);
      setReady(true);
    };

    const measure = (width: number, height: number) => {
      if (!width || !height) return;
      map.setAttribute("width", String(width));
      map.setAttribute("height", String(height));
      // El primer mapa espera a que el navegador quede libre para no competir con la carga. Después,
      // mientras la superficie cambia de tamaño se estira el mapa actual y se regenera al asentarse.
      cancelPending();
      const run = () => regenerate(width, height);
      if (size) {
        const timer = window.setTimeout(run, 120);
        cancelPending = () => clearTimeout(timer);
      } else {
        cancelPending = onIdle(run);
      }
    };

    // El tamaño sale del observer, que se entrega con el layout ya hecho; leer offsetWidth lo forzaría
    // si React acaba de montar algo en el mismo cuadro.
    const observer = new ResizeObserver(([entry]) => {
      const [box] = entry.borderBoxSize;
      measure(Math.round(box.inlineSize), Math.round(box.blockSize));
    });
    observer.observe(glass);
    return () => {
      active = false;
      observer.disconnect();
      cancelPending();
    };
  }, [bezel]);

  return (
    <>
      <span
        ref={glassRef}
        className={cx("liquid-glass", className, ready && "is-refracting")}
        style={ready ? ({ "--refraction": `url(#${id})` } as CSSProperties) : undefined}
        aria-hidden="true"
      />
      {/* Solo aloja el filtro: con display: none Chromium dejaría de resolverlo, y el estilo va en línea
          para que ninguna regla del contenedor (como `.x svg`) lo convierta en una caja visible. */}
      <svg className="liquid-glass-defs" style={defsStyle} aria-hidden="true" focusable="false">
        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={mapRef} x="0" y="0" preserveAspectRatio="none" result="map" />
          {channels.map(({ name, spread, matrix }) => (
            <Fragment key={name}>
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                // El mapa llega a ±0.5, así que la escala es el doble del desplazamiento deseado.
                scale={refraction * 2 * spread}
                xChannelSelector="R"
                yChannelSelector="G"
                result={`${name}-shift`}
              />
              <feColorMatrix in={`${name}-shift`} type="matrix" values={matrix} result={name} />
            </Fragment>
          ))}
          <feComposite in="r" in2="g" operator="arithmetic" k2={1} k3={1} result="rg" />
          <feComposite in="rg" in2="b" operator="arithmetic" k2={1} k3={1} result="lens" />
          {/* Se esmerila el fondo original: "lens" termina en el borde del vidrio y, al desenfocarlo,
              se volvería translúcido cerca del canto y dejaría ver la página nítida debajo. */}
          <feGaussianBlur in="SourceGraphic" stdDeviation={frost} edgeMode="duplicate" result="frost" />
          <feColorMatrix in="map" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="rim" />
          <feComposite in="lens" in2="rim" operator="in" result="sharp-rim" />
          <feComposite in="sharp-rim" in2="frost" operator="over" />
        </filter>
      </svg>
    </>
  );
}
