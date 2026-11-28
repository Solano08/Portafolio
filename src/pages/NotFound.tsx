import { Link } from "react-router";
import { ArrowRight } from "../components/Icons";
import { Page } from "../components/Page";
import { Reveal } from "../components/Reveal";
import { SplitText } from "../components/SplitText";
import { navigation } from "../data/site";
import "./NotFound.css";

export default function NotFound() {
  return (
    <Page title="Página no encontrada — David Solano" className="notfound">
      <section className="notfound__hero">
        <div className="container notfound__inner">
          <Reveal mode="enter">
            <span className="label">[ Error 404 ]</span>
          </Reveal>
          <SplitText as="h1" mode="enter" className="h-xl" text="Te perdiste en el *espacio*." />
          <Reveal mode="enter">
            <p className="lead">
              La página que buscas no existe o cambió de órbita. Vuelve a la base o explora otra sección.
            </p>
          </Reveal>
          <Reveal mode="enter" className="notfound__actions">
            <Link to="/" className="btn btn--primary btn--lg">
              Volver al inicio
              <ArrowRight className="btn__icon btn__icon--right" />
            </Link>
            <nav className="notfound__links" aria-label="Otras secciones">
              {navigation.slice(1).map((item) => (
                <Link key={item.path} to={item.path} className="link-underline">
                  {item.label}
                </Link>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
