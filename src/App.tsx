import { useEffect, useRef, useState } from "react";
import {
  projects,
  skills,
  path,
  explorations,
  honors,
  Project,
  Image,
} from "./content";

const GITHUB = "https://github.com/Asma-bey";
const LINKEDIN = "https://www.linkedin.com/in/asmabachirbey/";
const EMAIL = "asma.bachirb@gmail.com";

// Routage par « # » : fonctionne sur GitHub Pages sans configuration serveur.
function useRoute() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => {
      setHash(location.hash);
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return hash.replace(/^#\/?/, "");
}

function ProjectList() {
  return (
    <>
      {projects.map((p) => (
        <article className="row" key={p.slug}>
          <div>
            <h3>{p.question}</h3>
            <p className="name">{p.name}</p>
            <p className="soft">{p.tech}</p>
            <a
              href={`#/projets/${p.slug}`}
              aria-label={`Voir le projet : ${p.name}`}
            >
              Voir le projet
            </a>
          </div>
          {p.note && <aside>{p.note}</aside>}
        </article>
      ))}
    </>
  );
}

function About() {
  return (
    <div className="columns">
      <section>
        <h3>Auprès des jeunes</h3>
        <p>
          Je suis vice-présidente de l’
          <a href="https://www.facebook.com/profile.php?id=100068591929490">
            ACJE
          </a>
          , où je participe à la coordination d’activités culturelles et
          éducatives.
        </p>
      </section>
      <section>
        <h3>D’un lieu à l’autre</h3>
        <p>
          Mes études m’ont menée de Béjaïa à Augustana, aux États-Unis, où j’ai
          passé un semestre d’échange, puis à Cergy, où je poursuis aujourd’hui
          mon parcours en informatique.
        </p>
      </section>
      <section>
        <h3>Ce qui m’intrigue</h3>
        <p>
          L’accessibilité, la conception d’applications et la place de la
          technologie dans le quotidien.
        </p>
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <>
      <h1>À propos</h1>

      <p className="lead">
        Actuellement étudiante en L3 informatique à CY Cergy Paris Université,
        avec une mineure en informatique mobile, je développe mes compétences en
        programmation et en conception de solutions numériques. Ce qui
        m'intéresse particulièrement, c'est de transformer un besoin concret en
        une solution fonctionnelle : comprendre les attentes, analyser les
        contraintes, développer une approche et évaluer le résultat. Je souhaite
        approfondir mes compétences en développement logiciel et explorer
        davantage les domaines de la qualité logicielle et de l'évaluation des
        outils intégrant l'intelligence artificielle.
      </p>
      <h2>Parcours</h2>
      <dl>
        {path.map(([when, what]) => (
          <div className="pair" key={when}>
            <dt>{when}</dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
      <h2>Distinctions et programmes</h2>
      <dl>
        {honors.map((h) => (
          <div className="pair" key={h.title}>
            <dt>
              {h.title}
              <br />
              <span className="soft">{h.when}</span>
            </dt>
            <dd>
              <span className="soft">{h.where}</span>
              <br />
              {h.text}
              {h.url && (
                <>
                  {" "}
                  <a href={h.url}>{h.link}</a>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <h2>Compétences</h2>
      <p className="soft">
        Technologies que j’ai étudiées ou utilisées dans des projets. Mon niveau
        varie d’une technologie à l’autre.
      </p>
      <dl>
        {skills.map(([cat, list]) => (
          <div className="pair" key={cat}>
            <dt>{cat}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
      <h2>Au-delà des projets</h2>
      <About />
    </>
  );
}

function Home() {
  return (
    <>
      <header className="intro">
        <div>
          <h1>
            Je suis Asma, étudiante en informatique à Cergy. Je m'intéresse à la
            conception de logiciels, au développement d'applications et à la
            qualité des solutions numériques.
          </h1>
          <p className="soft">
            J'aime comprendre les besoins, concevoir des fonctionnalités et
            réfléchir à la manière dont la technologie peut apporter des
            réponses concrètes. Actuellement à la recherche d'un stage ou d'une
            alternance, je souhaite rejoindre une équipe et contribuer à des
            projets qui ont un impact réel.
          </p>
        </div>
        <div className="photo">
          <img
            src={`${import.meta.env.BASE_URL}abstract.jpg`}
            alt="Portrait d'Asma"
          />
        </div>
      </header>
      <h2>Projets</h2>
      <ProjectList />
      <h2>Au-delà des projets</h2>
      <About />
    </>
  );
}
function Gallery({ slug, images }: { slug: string; images: Image[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ i: 0, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    let best = 0,
      gap = Infinity;
    kids.forEach((k, n) => {
      const d = Math.abs(k.offsetLeft - el.scrollLeft);
      if (d < gap) {
        gap = d;
        best = n;
      }
    });
    setPos({
      i: best,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  };
  useEffect(update, []);
  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const next = Math.min(Math.max(pos.i + dir, 0), kids.length - 1);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: kids[next].offsetLeft,
      behavior: calm ? "auto" : "smooth",
    });
  };
  return (
    <section className="gallery" aria-label="Captures d’écran">
      <div className="shots" ref={ref} tabIndex={0} onScroll={update}>
        {images.map((i) => (
          <figure key={i.file}>
            <img
              src={`${import.meta.env.BASE_URL}images/${slug}/${i.file}`}
              alt={i.alt}
              loading="lazy"
            />
            {i.caption && <figcaption>{i.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <div className="shot-nav">
        <span aria-live="polite">
          {pos.end ? images.length : pos.i + 1} / {images.length}
        </span>
        <div>
          <button
            onClick={() => go(-1)}
            disabled={pos.i === 0}
            aria-label="Capture précédente"
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            disabled={pos.end}
            aria-label="Capture suivante"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

function ProjectPage({ p }: { p: Project }) {
  return (
    <article className="page">
      <h1>{p.question}</h1>
      <p className="name">{p.name}</p>
      <p className="soft">{p.tech}</p>
      <h2>Le projet</h2>
      <p>{p.summary}</p>
      {p.images && <Gallery slug={p.slug} images={p.images} />}
      {p.role && (
        <>
          <h2>Ma part</h2>
          <p>{p.role}</p>
        </>
      )}
      {p.limits && (
        <>
          <h2>Ses limites</h2>
          <p>{p.limits}</p>
        </>
      )}
      {p.links?.map((l) => (
        <p key={l.url}>
          <a href={l.url}>{l.label}</a>
        </p>
      ))}
      {p.repo && (
        <p>
          <a href={p.repo}>Voir le code sur GitHub</a>
        </p>
      )}
    </article>
  );
}

function Explorations() {
  return (
    <>
      <h2>Lectures et petites explorations</h2>
      <dl>
        {explorations.map((e) => (
          <div className="pair" key={e.name}>
            <dt>{e.name}</dt>
            <dd>
              {e.text}
              {e.repo && (
                <>
                  {" "}
                  <a href={e.repo}>Voir le code</a>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function App() {
  const route = useRoute();
  const project = projects.find((p) => route === `projets/${p.slug}`);
  let title = "Accueil";
  let view = <Home />;
  if (project) {
    title = project.name;
    view = <ProjectPage p={project} />;
  } else if (route === "projets") {
    title = "Projets";
    view = (
      <>
        <h1>Projets</h1>
        <ProjectList />
        <Explorations />
      </>
    );
  } else if (route === "a-propos") {
    title = "À propos";
    view = <AboutPage />;
  } else if (route === "contact") {
    view = (
      <>
        <h1>Contact</h1>
        <p className="lead">
          Je suis actuellement à la recherche d'un stage ou d'une alternance en
          informatique. Je suis particulièrement intéressée par le développement
          logiciel, le développement d'applications et les domaines liés à la
          qualité et à l'évaluation des solutions numériques. N'hésitez pas à me
          contacter pour échanger sur une opportunité ou un projet.
        </p>
        <dl>
          <div className="pair">
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </dd>
          </div>
          <div className="pair">
            <dt>LinkedIn</dt>
            <dd>
              <a href={LINKEDIN}>Asma Bachir Bey</a>
            </dd>
          </div>
          <div className="pair">
            <dt>GitHub</dt>
            <dd>
              <a href={GITHUB}>Asma-bey</a>
            </dd>
          </div>
        </dl>
      </>
    );
  }
  useEffect(() => {
    document.title = `${title} | Asma Bachir Bey`;
  }, [title]);

  return (
    <div className="wrap">
      <nav aria-label="Navigation principale">
        <a className="brand" href="#/">
          Asma Bachir Bey
        </a>
        <div>
          {[
            ["", "Accueil"],
            ["projets", "Projets"],
            ["a-propos", "À propos"],
            ["contact", "Contact"],
          ].map(([to, label]) => (
            <a
              key={to}
              href={`#/${to}`}
              aria-current={route === to ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
      <main>{view}</main>
    </div>
  );
}
