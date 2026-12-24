import Image from "next/image";
import { jobs, path, profile, projects, REPOS_PUBLIC, routes, ui, type Lang, type Project } from "@/data/content";
import { Calendar } from "./Calendar";
import { Evidence } from "./Evidence";
import { Response } from "./Response";
import { Shell } from "./Shell";
import { Tech } from "./Tech";

const today = () => new Date().toISOString().slice(0, 10);

const Tags = ({ items }: { items: string[] }) => <ul className="tags">{items.map((s) => <li key={s}>{s}</li>)}</ul>;

function Deliveries({ lang, items }: { lang: Lang; items: (typeof jobs)[number]["items"] }) {
  return items.map((i) => (
    <article className="delivery" key={i.en}>
      <h3>{i.area[lang]}</h3>
      <p>{i[lang]}</p>
      {i.how && <ul className="dots">{i.how.map((h) => <li key={h.en}>{h[lang]}</li>)}</ul>}
      {i.stack && <Tags items={i.stack} />}
    </article>
  ));
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [junior, intern] = jobs;
  const saferoute = projects.find((p) => p.slug === "saferoute")!;
  return (
    <Shell lang={lang} route="/">
      <div className="wrap hero">
        <div>
          <p className="hello"><Image src="/matheus-gomes-192.webp" alt={t.photoAlt} width={64} height={64} priority />{t.hello}</p>
          <h1>{t.headline}</h1>
          <p className="intro">{profile.intro[lang]}</p>
          <div className="actions">
            <a className="button" href="#experience">{t.seeProjects}</a>
            <a className="button quiet" href={profile.linkedin}>LinkedIn</a>
            <a className="button quiet" href={profile.github}>GitHub</a>
          </div>
        </div>
        <Response routes={routes(lang)} label={t.profileApi} />
      </div>

      <section className="wrap panel" id="experience">
        <div className="side">
          <h2>{t.atGovpass}</h2>
          <p>{junior.title[lang]}, {junior.period[lang]}</p>
          <p className="strong">{profile.about[1][lang]}</p>
          <p className="note">{projects.find((p) => p.slug === "govpass")!.code[lang]}</p>
        </div>
        <div className="deliveries">
          <Deliveries lang={lang} items={junior.items} />
          <div className="before"><h2>{t.before}</h2><p>{intern.period[lang]}</p></div>
          <Deliveries lang={lang} items={intern.items} />
        </div>
      </section>

      <section className="wrap block" id="projects">
        <h2>{t.projects}</h2>
        <article className="project">
          <div>
            <p className="meta">{saferoute.kind[lang]}, {saferoute.period[lang]}</p>
            <h3>{saferoute.name}</h3>
            <p>{saferoute.summary[lang]} {saferoute.role[lang]}</p>
            <div className="icons">{saferoute.stack.map((s) => <Tech key={s} name={s} size={30} label />)}</div>
            <a className="button" href={path(lang, "/projects/saferoute/")}>{t.moreSaferoute}</a>
          </div>
          <div className="phones">
            {saferoute.shots!.slice(0, 2).map((s) => <Image key={s.file} src={`/saferoute/${s.file}`} alt={s.alt[lang]} width={414} height={896} loading="lazy" />)}
          </div>
        </article>
      </section>

      <section className="wrap block" id="skills">
        <h2>{t.evidence}</h2>
        <Evidence lang={lang} />
      </section>

      <section className="wrap block" id="contributions">
        <h2>{t.contributions}</h2>
        <Calendar lang={lang} end={today()} />
        <p className="more"><a href={path(lang, "/contributions/")}>{t.byMonth}</a></p>
      </section>

      <section className="wrap block about" id="about">
        <h2>{t.about}</h2>
        <div>{[profile.about[0], profile.about[2]].map((p) => <p key={p.en}>{p[lang]}</p>)}</div>
      </section>
    </Shell>
  );
}

export function ProjectPage({ lang, project: p }: { lang: Lang; project: Project }) {
  const t = ui[lang];
  const open = p.slug === "saferoute" && REPOS_PUBLIC;
  return (
    <Shell lang={lang} route={`/projects/${p.slug}/`}>
      <article className="wrap page">
        <h1>{p.name}</h1>
        <p className="intro">{p.summary[lang]}</p>
        <dl className="sheet">
          <div><dt>{t.type}</dt><dd>{p.kind[lang]}</dd></div>
          <div><dt>{t.period}</dt><dd>{p.period[lang]}</dd></div>
          <div><dt>{t.code}</dt><dd>{open ? t.openCode : t.privateCode}</dd></div>
        </dl>
        {open && <div className="actions"><a className="button" href={`${profile.github}/Safe-Route-API`}>Safe-Route-API</a><a className="button quiet" href={`${profile.github}/Safe-Route-APP`}>Safe-Route-APP</a></div>}
        <div className="columns">
          <div>
            {!open && <p className="callout">{p.code[lang]}</p>}
            <section><h2>{t.problem}</h2><p>{p.problem[lang]}</p></section>
            <section><h2>{t.role}</h2><p>{p.role[lang]}</p></section>
            {p.sections.map((s) => <section key={s.title.en}><h2>{s.title[lang]}</h2><ul className="dots">{s.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul></section>)}
            {p.decisions && <section><h2>{t.decisions}</h2>{p.decisions.map((d) => <div className="decision" key={d.title.en}><h3>{d.title[lang]}</h3><p>{d.text[lang]}</p></div>)}</section>}
          </div>
          <aside><h2>{t.builtWith}</h2><ul>{p.stack.map((s) => <li key={s}><Tech name={s} size={28} />{s}</li>)}</ul></aside>
        </div>
        {p.shots && <section className="screens"><h2>{t.screens}</h2>
          <div className="shots" tabIndex={0} role="region" aria-label={t.screens}>
            {p.shots.map((s) => <figure key={s.file}><Image src={`/${p.slug}/${s.file}`} alt={s.alt[lang]} width={414} height={896} loading="lazy" /><figcaption>{s.alt[lang]}</figcaption></figure>)}
          </div><p className="note">{t.testData}</p></section>}
      </article>
    </Shell>
  );
}

export function SkillsPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <Shell lang={lang} route="/skills/">
      <div className="wrap page"><h1>{t.evidence}</h1><p className="intro">{t.evidenceText}</p><Evidence lang={lang} /></div>
    </Shell>
  );
}

export function ContributionsPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} route="/contributions/">
      <div className="wrap page"><h1>{ui[lang].contributions}</h1><Calendar lang={lang} end={today()} months /></div>
    </Shell>
  );
}
