import { path, profile, resumeFile, ui, type Lang } from "@/data/content";

export function Shell({ lang, route, children }: { lang: Lang; route: string; children: React.ReactNode }) {
  const t = ui[lang];
  const other: Lang = lang === "en" ? "pt" : "en";
  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href={path(lang)}>{profile.name}</a>
          <nav aria-label={t.home}>
            <a href={path(lang, "/#projects")}>{t.projects}</a>
            <a href={path(lang, "/skills/")}>{t.skills}</a>
            <a href={resumeFile(lang)}>{lang === "en" ? "Resume" : "Currículo"}</a>
            <a className="lang" href={path(other, route)} hrefLang={other === "pt" ? "pt-BR" : "en"} lang={other === "pt" ? "pt-BR" : "en"}>{t.other}</a>
          </nav>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer id="contact">
        <div className="wrap">
          <h2>{t.contact}</h2>
          <p style={{ marginTop: "0.6rem" }}>{t.contactText}</p>
          <ul>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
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
