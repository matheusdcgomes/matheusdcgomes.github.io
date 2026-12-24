import Image from "next/image";
import { groups, jobs, path, profile, projects, REPOS_PUBLIC, resumeFile, skills, ui, type Lang, type Project, type Skill } from "@/data/content";
import { Calendar } from "./Calendar";
import { Evidence } from "./Evidence";
import { Shell } from "./Shell";

const today = () => new Date().toISOString().slice(0, 10);

export function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <Shell lang={lang} route="/">
      <div className="wrap hero">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role[lang]} {lang === "en" ? "with Java, Spring Boot and PostgreSQL" : "com Java, Spring Boot e PostgreSQL"}</p>
          <p className="intro">{profile.intro[lang]}</p>
          <div className="actions">
            <a className="button" href={resumeFile(lang)}>{t.resume}</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <a href={`mailto:${profile.email}`}>{t.email}</a>
          </div>
        </div>
        <dl className="facts">
          {profile.facts.map((f) => <div key={f.label.en}><dt>{f.label[lang]}</dt><dd>{f.value[lang]}</dd></div>)}
        </dl>
      </div>

      <section className="block wash" id="skills"><div className="wrap">
        <h2>{t.evidence}</h2><p>{t.evidenceText}</p>
        <Evidence lang={lang} />
        <p className="more"><a href={path(lang, "/skills/")}>{t.seeAll}</a></p>
      </div></section>

      <section className="block" id="experience"><div className="wrap">
        <h2>{t.experience}</h2>
        {jobs.map((job) => (
          <article className="job" key={job.title.en}>
            <div><h3>{job.title[lang]}</h3><p>GovPass<br />{job.period[lang]}</p></div>
            <ul>{job.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul>
          </article>
        ))}
      </div></section>

      <section className="block" id="projects"><div className="wrap">
        <h2>{t.projects}</h2>
        {projects.map((p) => (
          <article className={p.shots ? "project" : "project text"} key={p.slug}>
            <div>
              <h3>{p.name}</h3>
              <p className="meta">{p.kind[lang]}, {p.period[lang]}</p>
              <p>{p.summary[lang]}</p><p>{p.role[lang]}</p>
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="more"><a href={path(lang, `/projects/${p.slug}/`)}>{t.seeProject}: {p.name}</a></p>
            </div>
            {p.shots && <div className="phones">{p.shots.slice(1).map((s) => <Image key={s.file} src={`/${p.slug}/${s.file}`} alt={s.alt[lang]} width={414} height={896} loading="lazy" />)}</div>}
          </article>
        ))}
      </div></section>

      <section className="block" id="education"><div className="wrap">
        <h2>{t.education}</h2>
        <div className="job"><div><h3>{t.degree}</h3></div><p>{t.school}<br />{t.degreePeriod}</p></div>
      </div></section>

      <section className="block" id="contributions"><div className="wrap">
        <h2>{t.contributions}</h2>
        <Calendar lang={lang} end={today()} />
        <p className="more"><a href={path(lang, "/contributions/")}>{t.byMonth}</a></p>
      </div></section>
    </Shell>
  );
}

export function ProjectPage({ lang, project: p }: { lang: Lang; project: Project }) {
  const t = ui[lang];
  return (
    <Shell lang={lang} route={`/projects/${p.slug}/`}>
      <article className="wrap page">
        <h1>{p.name}</h1>
        <p className="lead">{p.summary[lang]}</p>
        <p className="meta">{p.kind[lang]}, {p.period[lang]}</p>
        <section className="two">
          <div><h3>{t.problem}</h3><p>{p.problem[lang]}</p></div>
          <div><h3>{t.role}</h3><p>{p.role[lang]}</p></div>
        </section>
        <section className={p.sections.length > 1 ? "two" : undefined}>
          {p.sections.map((s) => <div key={s.title.en}><h3>{s.title[lang]}</h3><ul>{s.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul></div>)}
        </section>
        {p.shots && <section><h2>{t.screens}</h2>
          <div className="shots" tabIndex={0} role="region" aria-label={t.screens}>
            {p.shots.map((s) => <figure key={s.file}><Image src={`/${p.slug}/${s.file}`} alt={s.alt[lang]} width={414} height={896} loading="lazy" /><figcaption>{s.alt[lang]}</figcaption></figure>)}
          </div><p className="note">{t.mapCredit}</p></section>}
        {p.decisions && <section><h2>{t.decisions}</h2>
          {p.decisions.map((d) => <div key={d.title.en} style={{ marginTop: "1.4rem" }}><h3>{d.title[lang]}</h3><p style={{ marginTop: "0.4rem" }}>{d.text[lang]}</p></div>)}</section>}
        <section className="two">
          <div><h3>{t.builtWith}</h3><ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <div><h3>{t.code}</h3>
            {p.slug === "saferoute" && REPOS_PUBLIC
              ? <p><a href={`${profile.github}/Safe-Route-API`}>Safe-Route-API</a><br /><a href={`${profile.github}/Safe-Route-APP`}>Safe-Route-APP</a></p>
              : <p>{p.code[lang]}</p>}</div>
        </section>
      </article>
    </Shell>
  );
}

export function SkillsPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <Shell lang={lang} route="/skills/">
      <div className="wrap page">
        <h1>{t.evidence}</h1>
        <p className="lead">{t.evidenceText}</p>
        {(Object.keys(groups) as Skill["group"][]).map((g) => (
          <section key={g}><h2>{groups[g][lang]}</h2>
            {skills.filter((s) => s.group === g).map((s) => (
              <div className="skill" id={s.slug} key={s.slug}><h3>{s.name}</h3><dl>
                {s.govpass && <div><dt><a href={path(lang, "/projects/govpass/")}>{t.atWork}</a></dt><dd>{s.govpass[lang]}</dd></div>}
                {s.saferoute && <div><dt><a href={path(lang, "/projects/saferoute/")}>{t.capstone}</a></dt><dd>{s.saferoute[lang]}</dd></div>}
              </dl></div>
            ))}
          </section>
        ))}
      </div>
    </Shell>
  );
}

export function ContributionsPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} route="/contributions/">
      <div className="wrap page"><h1>{ui[lang].contributions}</h1><div style={{ marginTop: "1.5rem" }}><Calendar lang={lang} end={today()} months /></div></div>
    </Shell>
  );
}
