import { useEffect, useRef, useState } from "react";
import { scene } from "./scene";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shader";
import "./SpaceCanvas.css";

/**
 * Con la escena en reposo basta con ~30 cuadros por segundo. Cada cuadro del canvas obliga al
 * navegador a recomponer la pantalla, incluidos los vidrios con backdrop-filter que hay encima.
 */
const IDLE_FRAME_MS = 1000 / 30 - 2;

/**
 * Compila y enlaza sin consultar el resultado: esa consulta bloquea el hilo principal hasta que la
 * GPU termina. Con KHR_parallel_shader_compile se puede preguntar en cada cuadro si ya está listo.
 */
function linkProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  const shaders: WebGLShader[] = [];
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    shaders.push(shader);
  }
  gl.linkProgram(program);
  return { program, shaders };
}

/** Crea el contexto y arranca el bucle de dibujo. Devuelve la limpieza, o nada si WebGL no está disponible. */
function startScene(canvas: HTMLCanvasElement, onReady: () => void, onFail: () => void) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  const parallel = gl?.getExtension("KHR_parallel_shader_compile");
  const linked = gl ? linkProgram(gl) : null;
  if (!gl || !linked) {
    onFail();
    return;
  }
  const { program, shaders } = linked;

  // El scroll y el alto del viewport se guardan desde sus eventos: leerlos dentro del cuadro forzaría
  // un layout cada vez que motion acaba de escribir estilos.
  let width = 1;
  let height = 1;
  let viewportH = window.innerHeight;
  let scrollY = window.scrollY;
  const resize = () => {
    const cssW = window.innerWidth;
    const cssH = window.innerHeight;
    viewportH = cssH;
    let scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.65;
    const maxPixels = 1_400_000;
    if (cssW * cssH * scale * scale > maxPixels) scale = Math.sqrt(maxPixels / (cssW * cssH));
    width = Math.max(1, Math.round(cssW * scale));
    height = Math.max(1, Math.round(cssH * scale));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  };
  resize();
  window.addEventListener("resize", resize);

  const onScroll = () => {
    scrollY = window.scrollY;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  // El observer avisa también al empezar a observar, ya con el layout hecho.
  const resizeObserver = new ResizeObserver(() =>
    scene.setMaxScroll(document.documentElement.scrollHeight - window.innerHeight),
  );
  resizeObserver.observe(document.body);

  let raf = 0;
  let tick: FrameRequestCallback;
  let last = 0;
  let buffer: WebGLBuffer | null = null;

  const start = () => {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      for (const shader of shaders) {
        const log = gl.getShaderInfoLog(shader);
        if (log) console.error(log);
      }
      console.error(gl.getProgramInfoLog(program));
      onFail();
      return;
    }
    for (const shader of shaders) gl.deleteShader(shader);

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.useProgram(program);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      res: gl.getUniformLocation(program, "uRes"),
      time: gl.getUniformLocation(program, "uTime"),
      horizon: gl.getUniformLocation(program, "uHorizon"),
      glow: gl.getUniformLocation(program, "uGlow"),
      light: gl.getUniformLocation(program, "uLight"),
      ignite: gl.getUniformLocation(program, "uIgnite"),
    };

    let settled = false;
    let firstFrame = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (settled && now - last < IDLE_FRAME_MS) return;
      const dt = Math.min((now - last) / 1000, 1 / 15);
      last = now;
      const s = scene.update(now, dt, width / height, scrollY, viewportH);
      settled = s.settled;
      gl.uniform2f(uniforms.res, width, height);
      gl.uniform1f(uniforms.time, s.time);
      gl.uniform4f(uniforms.horizon, s.horizon[0], s.horizon[1], s.horizon[2], s.horizon[3]);
      gl.uniform2f(uniforms.glow, s.glow[0], s.glow[1]);
      gl.uniform4f(uniforms.light, s.light[0], s.light[1], s.light[2], s.light[3]);
      gl.uniform1f(uniforms.ignite, s.ignite);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (firstFrame) {
        firstFrame = false;
        onReady();
      }
    };
    tick = frame;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const waitForLink = () => {
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      raf = requestAnimationFrame(waitForLink);
      return;
    }
    start();
  };

  tick = waitForLink;
  waitForLink();

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    onFail();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onPointer);
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    resizeObserver.disconnect();
    for (const shader of shaders) gl.deleteShader(shader);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

export function SpaceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    scene.setReducedMotion(reducedQuery.matches);
    const onReducedChange = () => scene.setReducedMotion(reducedQuery.matches);
    reducedQuery.addEventListener("change", onReducedChange);

    // Crear el contexto WebGL espera a la GPU (decenas de ms, bastantes más sin caché de shaders).
    // Se hace justo después del primer pintado para no retrasar lo primero que se ve.
    let stop: (() => void) | undefined;
    let timer = 0;
    const raf = requestAnimationFrame(() => {
      timer = window.setTimeout(() => {
        stop = startScene(canvas, () => setReady(true), () => setFailed(true));
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      stop?.();
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  if (failed) return <div className="space space--fallback" aria-hidden="true" />;
  return <canvas ref={canvasRef} className={`space${ready ? " is-ready" : ""}`} aria-hidden="true" />;
}
