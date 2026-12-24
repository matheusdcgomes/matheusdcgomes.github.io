import { path, profile, resumeFile, ui, type Lang } from "@/data/content";

export function Shell({ lang, route, children }: { lang: Lang; route: string; children: React.ReactNode }) {
  const t = ui[lang];
  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href={path(lang)} aria-label={profile.name}>Matheus<i>.</i></a>
          <nav aria-label={t.home}>
            <a href={path(lang, "/#experience")}>{t.experience}</a>
            <a href={path(lang, "/#projects")}>{t.projects}</a>
            <a href={path(lang, "/#skills")}>{t.skills}</a>
            <a href={path(lang, "/#contributions")}>{t.contributions}</a>
          </nav>
          <div className="lang">
            {(["pt", "en"] as Lang[]).map((l) => (
              <a key={l} href={path(l, route)} hrefLang={l === "pt" ? "pt-BR" : "en"} aria-label={l === "pt" ? "Português" : "English"} aria-current={l === lang ? "true" : undefined}>{l.toUpperCase()}</a>
            ))}
          </div>
          <a className="resume" href={resumeFile(lang)}>{t.resumeShort}</a>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer id="contact">
        <div className="wrap">
          <h2>{t.contact}</h2>
          <p>{t.contactText}</p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <ul>
            <li><a href={profile.linkedin}>LinkedIn</a></li>
            <li><a href={profile.github}>GitHub</a></li>
            <li><a href={resumeFile("en")}>Resume (PDF)</a></li>
            <li><a href={resumeFile("pt")}>Currículo (PDF)</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
