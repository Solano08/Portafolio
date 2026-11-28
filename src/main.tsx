import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/geist-mono";
import "./styles/base.css";
import "./styles/ui.css";
import App from "./App";
import { initSmoothScroll } from "./lib/smoothScroll";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
// Antes del primer render: las clases que Lenis pone en <html> obligarían a recalcular los estilos de toda la página.
initSmoothScroll();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
