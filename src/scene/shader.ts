export const VERTEX_SHADER = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;
uniform float uTime;
uniform vec4 uHorizon; // centro x del brillo, altura de la línea (unidades = alto del viewport), concentración, velo
uniform vec2 uGlow;    // brillo, resplandor inferior
uniform vec4 uLight;   // x, y, intensidad, tamaño
uniform float uIgnite;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - 0.5 * uRes) / uRes.y;
  float aspect = uRes.x / uRes.y;

  float ig = uIgnite;
  float dx = p.x - uHorizon.x;
  float h = p.y - uHorizon.y;
  float focus = uHorizon.z * mix(12.0, 1.0, ig);
  float core = exp(-dx * dx * focus);
  float wide = exp(-dx * dx * focus * 0.12);
  float glow = uGlow.x * smoothstep(0.0, 0.65, ig);

  // Cielo profundo
  vec3 col = mix(vec3(0.011, 0.018, 0.042), vec3(0.003, 0.005, 0.012), smoothstep(-0.3, 0.55, p.y));

  // Nebulosa azul secundaria
  vec2 lp = vec2(uLight.x * aspect * 0.5, uLight.y);
  float ld = length(p - lp) / max(uLight.w, 0.01);
  col += vec3(0.05, 0.19, 0.55) * exp(-ld * ld * 1.6) * uLight.z * 0.85;
  col += vec3(0.03, 0.08, 0.26) * exp(-ld * 0.9) * uLight.z * 0.35;

  // Línea de luz: blanco, azul claro y azul oscuro hacia arriba; por debajo solo un destello corto
  float y = h > 0.0 ? h : -h * 4.0;
  vec3 atm = vec3(0.84, 0.95, 1.00) * exp(-y * 120.0) * (0.22 + 1.7 * core);
  atm += vec3(0.38, 0.64, 1.00) * exp(-y * 19.0) * (0.08 + 1.05 * core);
  atm += vec3(0.09, 0.24, 0.74) * exp(-y * 4.6) * (0.05 + 0.8 * wide);
  atm += vec3(0.03, 0.08, 0.26) * exp(-y * 1.4) * (0.16 * wide);
  col += atm * glow;

  // Resplandor inferior (amanecer)
  float fy = frag.y / uRes.y;
  float haze = uGlow.y * smoothstep(0.0, 0.65, ig);
  col += (vec3(0.02, 0.07, 0.42) * exp(-fy * 3.2)
        + vec3(0.18, 0.45, 1.00) * exp(-fy * 9.0)
        + vec3(0.65, 0.92, 1.00) * exp(-fy * 30.0)) * haze;

  // Velo de la transición: oscurece lo que queda bajo la línea mientras sube
  float under = smoothstep(0.0, 0.06, -h) * uHorizon.w;
  col = mix(col, vec3(0.004, 0.007, 0.016), under);

  // Viñeta
  vec2 q = frag / uRes - 0.5;
  col *= 1.0 - dot(q, q) * 0.55;

  // Tonemap suave
  col = 1.0 - exp(-col * 1.5);

  // Dithering contra el banding
  col += (hash(frag + fract(uTime) * 61.0) - 0.5) * (1.6 / 255.0);

  gl_FragColor = vec4(col, 1.0);
}
`;
