import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion, stagger, useMotionValueEvent, useScroll, type Variants } from "motion/react";
import { navigation, site } from "../data/site";
import { useApp } from "../lib/app";
import { cx } from "../lib/cx";
import { useMediaQuery } from "../lib/hooks";
import { EASE_IN_OUT, EASE_OUT } from "../lib/motion";
import { lockScroll } from "../lib/smoothScroll";
import { SocialGlyph } from "./Icons";
import { LiquidGlass } from "./LiquidGlass";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";
import { MainNav } from "./MainNav";
import { RollText } from "./RollText";
import "./Header.css";

type Point = { x: number; y: number };

export function Header() {
  const { pathname } = useLocation();
  const { introDone } = useApp();
  const desktop = useMediaQuery("(min-width: 960px)");
  const [open, setOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState<Point | null>(null);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const islandRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setCompact(y > 40);
    if (y > previous && y > 240) setHidden(true);
    else if (y < previous - 4 || y < 240) setHidden(false);
  });

  // Se exponen en CSS el ancho del contenido (para animar la barra compacta) y el de la navegación
  // (para que arriba el vidrio la envuelva solo a ella).
  useLayoutEffect(() => {
    const island = islandRef.current;
    if (!island) return;
    const parts = Array.from(island.querySelectorAll<HTMLElement>("[data-island-part]"));
    const nav = island.querySelector<HTMLElement>(".nav");
    const measure = () => {
      const content = parts.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
      island.style.setProperty("--island-content", `${Math.ceil(content)}px`);
      island.style.setProperty("--nav-w", `${nav?.offsetWidth ?? 0}px`);
    };
    const observer = new ResizeObserver(measure);
    parts.forEach((el) => observer.observe(el));
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggleMenu = () => {
    const rect = menuButtonRef.current?.getBoundingClientRect();
    if (!open && rect) setMenuOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    setOpen((v) => !v);
  };

  // En escritorio la cápsula compacta queda siempre a mano; en móvil se oculta al bajar para ganar espacio.
  const visible = introDone && (desktop || !hidden || open);

  return (
    <>
      <motion.header
        className={cx("header", compact && "is-compact", open && "is-open")}
        initial={{ y: "-130%" }}
        animate={{ y: visible ? "0%" : "-130%" }}
        transition={{ duration: visible ? 1.1 : 0.6, ease: EASE_OUT, delay: visible && !revealed ? 0.5 : 0 }}
        onAnimationComplete={() => visible && setRevealed(true)}
      >
        <div className="header__inner">
          <div ref={islandRef} className="island">
            <LiquidGlass className="island__bg" />

            <div className="island__start">
              <Link to="/" className="brand" aria-label={`${site.name} — Inicio`} data-island-part>
                <Logo className="brand__logo" />
                <span className="brand__name">
                  <RollText text={site.name} />
                </span>
              </Link>
            </div>

            <MainNav ready={introDone} />

            <div className="island__end">
              <div className="header__actions" data-island-part>
                <Magnetic strength={0.18} className="header__cta-wrap">
                  <Link to="/contacto" className="btn btn--ghost btn--sm header__cta">
                    <span className="status-dot" />
                    <RollText text="Hablemos" />
                  </Link>
                </Magnetic>
                <button
                  ref={menuButtonRef}
                  type="button"
                  className={cx("menu-btn", open && "is-open")}
                  aria-expanded={open}
                  aria-controls="menu-movil"
                  aria-label={open ? "Cerrar menú" : "Abrir menú"}
                  onClick={toggleMenu}
                >
                  <span className="menu-btn__line menu-btn__line--top" />
                  <span className="menu-btn__line menu-btn__line--bottom" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <MobileMenu origin={menuOrigin} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

const menuList: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.07, { startDelay: 0.3 }) } },
};

const menuItem: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } },
};

function MobileMenu({ origin, onClose }: { origin: Point | null; onClose: () => void }) {
  const at = origin ? `${origin.x}px ${origin.y}px` : "calc(100% - 46px) 42px";
  const clip = (size: string) => `circle(${size} at ${at})`;

  return (
    <motion.div
      id="menu-movil"
      className="mmenu"
      initial={{ clipPath: clip("0%") }}
      animate={{ clipPath: clip("150%") }}
      exit={{ clipPath: clip("0%") }}
      transition={{ duration: 0.85, ease: EASE_IN_OUT }}
    >
      <nav className="mmenu__nav" aria-label="Menú móvil">
        <motion.ul variants={menuList} initial="hidden" animate="show">
          {navigation.map((item) => (
            <li key={item.path} className="mmenu__item">
              <motion.span className="mmenu__row" variants={menuItem}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) => cx("mmenu__link", isActive && "is-active")}
                  onClick={onClose}
                >
                  <span className="mmenu__index">{item.index}</span>
                  {item.label}
                </NavLink>
              </motion.span>
            </li>
          ))}
        </motion.ul>
      </nav>

      <motion.div
        className="mmenu__footer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.8, ease: EASE_OUT } }}
      >
        <a href={`mailto:${site.email}`} className="mmenu__mail">
          {site.email}
        </a>
        <div className="mmenu__meta">
          <div className="mmenu__socials">
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                <SocialGlyph icon={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
