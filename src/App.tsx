import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router";
import { AnimatePresence, MotionConfig } from "motion/react";
import { Cursor } from "./components/Cursor";
import { Header } from "./components/Header";
import { TransitionLabel } from "./components/TransitionLabel";
import { AppContext, type AppState } from "./lib/app";
import { scrollToElement } from "./lib/smoothScroll";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import { scene } from "./scene/scene";
import { SpaceCanvas } from "./scene/SpaceCanvas";

function skipToContent(e: MouseEvent<HTMLAnchorElement>) {
  const main = document.getElementById("contenido");
  if (!main) return;
  e.preventDefault();
  main.focus({ preventScroll: true });
  scrollToElement(main);
}

/**
 * Estado de la intro. Recibe la app como `children` para que, al cambiar, solo se re-rendericen
 * los componentes que lo leen y no la vista entera justo cuando empiezan las animaciones de entrada.
 */
function AppStateProvider({ children }: { children: ReactNode }) {
  const [appState, setAppState] = useState<AppState>({ introDone: false, labelVisible: true });

  const setLabelVisible = useCallback((labelVisible: boolean) => {
    setAppState((s) =>
      s.labelVisible === labelVisible ? s : { introDone: s.introDone || !labelVisible, labelVisible },
    );
  }, []);

  return (
    <AppContext.Provider value={appState}>
      {children}
      <TransitionLabel onVisibleChange={setLabelVisible} />
    </AppContext.Provider>
  );
}

export default function App() {
  const location = useLocation();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    scene.startIntro();
  }, []);

  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    scene.setRoute(location.pathname, previousPath.current !== null);
    previousPath.current = location.pathname;
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <AppStateProvider>
        <SpaceCanvas />
        <div className="grain" aria-hidden="true" />
        <a href="#contenido" className="skip-link" onClick={skipToContent}>
          Saltar al contenido
        </a>
        <Header />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/sobre-mi" element={<About />} />
            <Route path="/proyectos" element={<Projects />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>

        <Cursor />
      </AppStateProvider>
    </MotionConfig>
  );
}
