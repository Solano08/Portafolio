import { useEffect, type ReactNode } from "react";
import { motion } from "motion/react";
import { useApp } from "../lib/app";
import { cx } from "../lib/cx";
import { useDocumentTitle } from "../lib/hooks";
import { pageVariants } from "../lib/motion";
import { scrollToTop } from "../lib/smoothScroll";
import { Deferred } from "./Deferred";
import { Footer } from "./Footer";

type PageProps = {
  title: string;
  className?: string;
  children: ReactNode;
};

export function Page({ title, className, children }: PageProps) {
  const { introDone } = useApp();
  useDocumentTitle(title);

  // Efecto pasivo: se ejecuta después de que la vista anterior (y sus bloqueos de scroll) se desmonten.
  useEffect(() => {
    scrollToTop();
  }, []);

  return (
    <motion.main
      id="contenido"
      tabIndex={-1}
      className={cx("page", className)}
      variants={pageVariants}
      initial="initial"
      animate={introDone ? "enter" : "initial"}
      exit="exit"
    >
      {children}
      <Deferred>
        <Footer />
      </Deferred>
    </motion.main>
  );
}
