import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Precarga las fuentes del primer pantallazo. Sin esto el navegador las descubre en el primer layout
 * y, al llegar, vuelve a maquetar toda la página.
 */
function preloadFonts(patterns: RegExp[]): Plugin {
  let base = "/";
  return {
    name: "preload-fonts",
    apply: "build",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((file) => patterns.some((pattern) => pattern.test(file)))
          .map((file) => ({
            tag: "link",
            attrs: { rel: "preload", href: base + file, as: "font", type: "font/woff2", crossorigin: true },
            injectTo: "head",
          }));
      },
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    preloadFonts([
      /inter-tight-latin-wght-normal-[\w-]+\.woff2$/,
      /geist-mono-latin-wght-normal-[\w-]+\.woff2$/,
      /instrument-serif-latin-400-italic-[\w-]+\.woff2$/,
    ]),
  ],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "react", test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
            { name: "motion", test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
          ],
        },
      },
    },
  },
});
