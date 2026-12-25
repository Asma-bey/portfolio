import { useEffect, useRef, useState } from "react";
import { content } from "./content";
import type { Content, Image, Lang, Project } from "./types";

const GITHUB = "https://github.com/Asma-bey";
const LINKEDIN = "https://www.linkedin.com/in/asmabachirbey/";
const EMAIL = "asma.bachirb@gmail.com";
const ACJE = "https://www.facebook.com/profile.php?id=100068591929490";

// ---------------------------------------------------------------------------
// Routage par « # » (fonctionne sur GitHub Pages sans configuration serveur).
// Français : #/projets/glucohealth      English : #/en/projects/glucohealth
// ---------------------------------------------------------------------------
type Page = "home" | "projects" | "about" | "contact";
type Route = { lang: Lang; page: Page; slug?: string };

const SEGMENT: Record<Lang, Record<Exclude<Page, "home">, string>> = {
  fr: { projects: "projets", about: "a-propos", contact: "contact" },
  en: { projects: "projects", about: "about", contact: "contact" },
};

function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  let lang: Lang = "fr";
  if (parts[0] === "en") {
    lang = "en";
    parts.shift();
  }
  const pages = Object.keys(SEGMENT[lang]) as Exclude<Page, "home">[];
  const page = pages.find((p) => SEGMENT[lang][p] === parts[0]) ?? "home";
  return { lang, page, slug: page === "projects" ? parts[1] : undefined };
}

function href(lang: Lang, page: Page, slug?: string) {
  const prefix = lang === "en" ? "en/" : "";
  if (page === "home") return `#/${prefix}`;
  return `#/${prefix}${SEGMENT[lang][page]}${slug ? `/${slug}` : ""}`;
}

function useRoute(): Route {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => {
      setHash(location.hash);
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return parse(hash);
}

// ---------------------------------------------------------------------------
type Props = { t: Content; lang: Lang };

function ProjectList({ t, lang }: Props) {
  return (
    <>
      {t.projects.map((p) => (
        <article className="row" key={p.slug}>
          <div>
            <h3>{p.question}</h3>
            <p className="name">{p.name}</p>
            <p className="soft">{p.tech}</p>
            <a
              href={href(lang, "projects", p.slug)}
              aria-label={t.ui.viewProjectAria.replace("{name}", p.name)}
            >
              {t.ui.viewProject}
            </a>
          </div>
          {p.note && <aside>{p.note}</aside>}
        </article>
      ))}
    </>
  );
}

function About({ t }: { t: Content }) {
  const [first, ...rest] = t.ui.beyond;
  return (
    <div className="columns">
      <section>
        <h3>{first.title}</h3>
        <p>
          {t.ui.acjeBefore}
          <a href={ACJE}>ACJE</a>
          {t.ui.acjeAfter}
        </p>
      </section>
      {rest.map((b) => (
        <section key={b.title}>
          <h3>{b.title}</h3>
          <p>{b.text}</p>
        </section>
      ))}
    </div>
  );
}

function AboutPage({ t }: { t: Content }) {
  return (
    <>
      <h1>{t.ui.aboutH}</h1>
      <p className="lead">{t.ui.aboutLead}</p>
      <h2>{t.ui.pathH}</h2>
      <dl>
        {t.path.map(([when, what]) => (
          <div className="pair" key={when}>
            <dt>{when}</dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
      <h2>{t.ui.honorsH}</h2>
      <dl>
        {t.honors.map((h) => (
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
      <h2>{t.ui.skillsH}</h2>
      <p className="soft">{t.ui.skillsIntro}</p>
      <dl>
        {t.skills.map(([cat, list]) => (
          <div className="pair" key={cat}>
            <dt>{cat}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
      <h2>{t.ui.beyondH}</h2>
      <About t={t} />
    </>
  );
}

function Home({ t, lang }: Props) {
  return (
    <>
      <header className="intro">
        <div>
          <h1>{t.ui.homeTitle}</h1>
          <p className="soft">{t.ui.homeIntro}</p>
        </div>
        <div className="photo">
          {/* Illustration décorative : alt vide pour les lecteurs d’écran */}
          <img src={`${import.meta.env.BASE_URL}abstract.jpg`} alt="" />
        </div>
      </header>
      <h2>{t.ui.projectsH}</h2>
      <ProjectList t={t} lang={lang} />
      <h2>{t.ui.beyondH}</h2>
      <About t={t} />
    </>
  );
}

function Gallery({
  slug,
  images,
  t,
}: {
  slug: string;
  images: Image[];
  t: Content;
}) {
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
    <section className="gallery" aria-label={t.ui.galleryLabel}>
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
            aria-label={t.ui.prevShot}
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            disabled={pos.end}
            aria-label={t.ui.nextShot}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

function ProjectPage({ p, t }: { p: Project; t: Content }) {
  return (
    <article className="page">
      <h1>{p.question}</h1>
      <p className="name">{p.name}</p>
      <p className="soft">{p.tech}</p>
      <h2>{t.ui.projectH}</h2>
      <p>{p.summary}</p>
      {p.images && <Gallery slug={p.slug} images={p.images} t={t} />}
      {p.role && (
        <>
          <h2>{t.ui.roleH}</h2>
          <p>{p.role}</p>
        </>
      )}
      {p.limits && (
        <>
          <h2>{t.ui.limitsH}</h2>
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
          <a href={p.repo}>{t.ui.viewCodeGithub}</a>
        </p>
      )}
    </article>
  );
}

function Explorations({ t }: { t: Content }) {
  return (
    <>
      <h2>{t.ui.explorationsH}</h2>
      <dl>
        {t.explorations.map((e) => (
          <div className="pair" key={e.name}>
            <dt>{e.name}</dt>
            <dd>
              {e.text}
              {e.repo && (
                <>
                  {" "}
                  <a href={e.repo}>{t.ui.viewCode}</a>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function ContactPage({ t }: { t: Content }) {
  return (
    <>
      <h1>{t.ui.contactH}</h1>
      <p className="lead">{t.ui.contactLead}</p>
      <dl>
        <div className="pair">
          <dt>{t.ui.email}</dt>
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

export default function App() {
  const route = useRoute();
  const { lang, page, slug } = route;
  const t = content[lang];
  const project =
    page === "projects" && slug
      ? t.projects.find((p) => p.slug === slug)
      : undefined;

  let title: string = t.ui.nav.home;
  let view = <Home t={t} lang={lang} />;
  if (project) {
    title = project.name;
    view = <ProjectPage p={project} t={t} />;
  } else if (page === "projects") {
    title = t.ui.nav.projects;
    view = (
      <>
        <h1>{t.ui.projectsH}</h1>
        <ProjectList t={t} lang={lang} />
        <Explorations t={t} />
      </>
    );
  } else if (page === "about") {
    title = t.ui.nav.about;
    view = <AboutPage t={t} />;
  } else if (page === "contact") {
    title = t.ui.nav.contact;
    view = <ContactPage t={t} />;
  }

  // Titre de l’onglet, langue du document et description pour les moteurs de recherche.
  useEffect(() => {
    document.title = `${title} | ${t.ui.siteTitle}`;
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.ui.metaDescription);
  }, [title, lang, t]);

  const other: Lang = lang === "fr" ? "en" : "fr";
  const items: [Page, string][] = [
    ["home", t.ui.nav.home],
    ["projects", t.ui.nav.projects],
    ["about", t.ui.nav.about],
    ["contact", t.ui.nav.contact],
  ];

  return (
    <div className="wrap">
      <nav aria-label={t.ui.navLabel}>
        <a className="brand" href={href(lang, "home")}>
          Asma Bachir Bey
        </a>
        <div>
          {items.map(([to, label]) => (
            <a
              key={to}
              href={href(lang, to)}
              aria-current={page === to && !slug ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          <a
            className="lang"
            href={href(other, page, slug)}
            lang={other}
            aria-label={t.ui.otherLangLabel}
          >
            {t.ui.otherLangName}
          </a>
        </div>
      </nav>
      <main>{view}</main>
    </div>
  );
}
