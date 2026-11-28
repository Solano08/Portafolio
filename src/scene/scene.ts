/**
 * Estado de la escena espacial de fondo. Cada ruta define una "toma" de la línea de luz
 * (altura, centro y concentración del brillo...) y el controlador interpola entre
 * ellas, añade parallax con el mouse, reacciona al scroll y ejecuta la transición
 * de inmersión (la línea sube, cubre la pantalla y revela la nueva vista).
 */

export type SceneConfig = {
  /** Altura de la línea de luz. Unidades = alto del viewport, 0 = centro, -0.5 = borde inferior. */
  horizon: number;
  horizonMobile: number;
  /** Centro horizontal del brillo (en pantallas 16:10, ±0.8 = bordes). */
  x: number;
  /** Concentración del brillo alrededor del centro: valores altos lo vuelven más puntual. */
  focus: number;
  glow: number;
  /** Resplandor inferior estilo amanecer. */
  haze: number;
  lightX: number;
  lightY: number;
  light: number;
  lightSize: number;
  /** Cuánto baja la línea al hacer scroll y cuánto sube al final de la página. */
  sink: number;
  rise: number;
};

const SCENES: Record<string, SceneConfig> = {
  "/": {
    horizon: -0.5,
    horizonMobile: -0.5,
    x: 0,
    focus: 2,
    glow: 1,
    haze: 0.25,
    lightX: 0.85,
    lightY: 0.45,
    light: 0.35,
    lightSize: 0.55,
    sink: 0.42,
    rise: 0.42,
  },
  "/sobre-mi": {
    horizon: -0.5,
    horizonMobile: -0.5,
    x: -0.55,
    focus: 1.2,
    glow: 0.9,
    haze: 0,
    lightX: 0.78,
    lightY: 0.42,
    light: 1,
    lightSize: 0.6,
    sink: 0.22,
    rise: 0.22,
  },
  "/proyectos": {
    horizon: -0.5,
    horizonMobile: -0.5,
    x: 0.55,
    focus: 0.6,
    glow: 0.95,
    haze: 0,
    lightX: -0.82,
    lightY: 0.46,
    light: 0.7,
    lightSize: 0.6,
    sink: 0.08,
    rise: 0.08,
  },
  "/contacto": {
    horizon: -0.5,
    horizonMobile: -0.5,
    x: 0,
    focus: 0.05,
    glow: 1.3,
    haze: 0.85,
    lightX: 0,
    lightY: 0.6,
    light: 0,
    lightSize: 0.6,
    sink: 0.16,
    rise: 0.12,
  },
  "*": {
    horizon: -0.5,
    horizonMobile: -0.5,
    x: 0,
    focus: 1.6,
    glow: 0.8,
    haze: 0,
    lightX: 0.7,
    lightY: 0.4,
    light: 0.45,
    lightSize: 0.7,
    sink: 0,
    rise: 0,
  },
};

const KEYS = Object.keys(SCENES["/"]) as (keyof SceneConfig)[];

/** Altura de la línea con la pantalla cubierta: por encima del borde superior. */
const COVER_HORIZON = 0.72;
const DIVE_UP = 0.78;
const DIVE_HOLD = 0.1;
const DIVE_DOWN = 1.3;
const INTRO = 2.8;

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeInCubic = (t: number) => t * t * t;
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

export function sceneFor(pathname: string): SceneConfig {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return SCENES[clean] ?? SCENES["*"];
}

export type SceneFrame = {
  horizon: [number, number, number, number];
  glow: [number, number];
  light: [number, number, number, number];
  ignite: number;
  time: number;
  /** Sin intro, transición ni valores acercándose a su destino: solo queda la respiración del brillo. */
  settled: boolean;
};

const SETTLE_EPSILON = 1e-3;
const near = (a: number, b: number, epsilon = SETTLE_EPSILON) => Math.abs(a - b) < epsilon;

class SceneController {
  private target: SceneConfig = { ...SCENES["/"] };
  private current: SceneConfig = { ...SCENES["/"] };
  private pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  private scrollOffset = 0;
  private endBoost = 0;
  private cover = 0;
  private diveStart: number | null = null;
  private diveFrom = 0;
  private swapped = true;
  private ignite = 0;
  private introStart: number | null = null;
  private time = 0;
  private reduced = false;
  private maxScroll = 0;

  setReducedMotion(reduced: boolean) {
    this.reduced = reduced;
    if (reduced) {
      this.ignite = 1;
      this.cover = 0;
      this.diveStart = null;
    }
  }

  /** Cambia la toma de la escena. Con `animate`, ejecuta la transición de inmersión. */
  setRoute(pathname: string, animate: boolean) {
    this.target = { ...sceneFor(pathname) };
    if (!animate || this.reduced) {
      this.current = { ...this.target };
      return;
    }
    this.diveStart = performance.now();
    this.diveFrom = this.cover;
    this.swapped = false;
  }

  /** Amanecer inicial: el horizonte se enciende desde el centro. */
  startIntro() {
    if (this.reduced) {
      this.ignite = 1;
      return;
    }
    this.introStart = performance.now();
  }

  /** Coordenadas normalizadas del puntero (-1..1). */
  setPointer(x: number, y: number) {
    this.pointer.tx = x;
    this.pointer.ty = y;
  }

  setMaxScroll(value: number) {
    this.maxScroll = Math.max(0, value);
  }

  private swap() {
    if (this.swapped) return;
    this.current = { ...this.target };
    this.scrollOffset = 0;
    this.endBoost = 0;
    this.swapped = true;
  }

  update(now: number, dt: number, aspect: number, scrollY: number, viewportH: number): SceneFrame {
    if (!this.reduced) this.time += dt;

    if (this.diveStart !== null) {
      const t = (now - this.diveStart) / 1000;
      if (t < DIVE_UP) {
        this.cover = lerp(this.diveFrom, 1, easeInCubic(t / DIVE_UP));
      } else if (t < DIVE_UP + DIVE_HOLD) {
        this.cover = 1;
        this.swap();
      } else if (t < DIVE_UP + DIVE_HOLD + DIVE_DOWN) {
        this.swap();
        this.cover = 1 - easeOutQuart((t - DIVE_UP - DIVE_HOLD) / DIVE_DOWN);
      } else {
        this.swap();
        this.cover = 0;
        this.diveStart = null;
      }
    }

    if (this.introStart !== null) {
      const t = (now - this.introStart) / 1000;
      this.ignite = easeOutCubic(clamp(t / INTRO, 0, 1));
      if (t >= INTRO) this.introStart = null;
    }

    const k = this.reduced ? 1 : 1 - Math.exp(-dt * 2.4);
    for (const key of KEYS) {
      this.current[key] += (this.target[key] - this.current[key]) * k;
    }

    const kp = 1 - Math.exp(-dt * 2.2);
    this.pointer.x += (this.pointer.tx - this.pointer.x) * kp;
    this.pointer.y += (this.pointer.ty - this.pointer.y) * kp;

    const c = this.current;
    const sinkProgress = clamp(scrollY / (viewportH * 0.9), 0, 1);
    const pageProgress = this.maxScroll > viewportH * 0.6 ? clamp(scrollY / this.maxScroll, 0, 1) : 0;
    const end = smoothstep(0.8, 1, pageProgress);
    const targetOffset = -c.sink * easeInOutSine(sinkProgress) + c.rise * end;
    const ks = this.reduced ? 1 : 1 - Math.exp(-dt * 6);
    this.scrollOffset += (targetOffset - this.scrollOffset) * ks;
    this.endBoost += (end - this.endBoost) * ks;

    const mobile = aspect < 0.85;
    const introLift = (1 - this.ignite) * -0.07;
    let horizon =
      (mobile ? c.horizonMobile : c.horizon) + this.scrollOffset + introLift + this.pointer.y * 0.012;
    const cx = c.x * Math.min(aspect / 1.6, 1) + this.pointer.x * 0.025;
    if (this.cover > 0.0001) horizon = lerp(horizon, COVER_HORIZON, this.cover);

    const breathe = this.reduced ? 1 : 1 + Math.sin(this.time * 0.7) * 0.035;
    const glow = c.glow * breathe * (1 + this.endBoost * 0.35);

    const settled =
      this.introStart === null &&
      this.diveStart === null &&
      near(this.pointer.x, this.pointer.tx) &&
      near(this.pointer.y, this.pointer.ty) &&
      near(this.scrollOffset, targetOffset, 1e-4) &&
      near(this.endBoost, end) &&
      KEYS.every((key) => near(this.current[key], this.target[key]));

    return {
      horizon: [cx, horizon, c.focus, this.cover],
      glow: [glow, c.haze * (1 + this.endBoost * 0.25)],
      light: [c.lightX, c.lightY, c.light, c.lightSize],
      ignite: this.ignite,
      time: this.time,
      settled,
    };
  }
}

export const scene = new SceneController();
