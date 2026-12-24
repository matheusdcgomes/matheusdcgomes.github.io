import type { Metadata } from "next";
import { jobs, path, profile, projects, SITE, skills, type Lang } from "@/data/content";

export const pageMeta = (lang: Lang, route: string, title: string, description: string, image = "/og.png"): Metadata => ({
  metadataBase: new URL(SITE),
  title, description,
  alternates: { canonical: path(lang, route), languages: { en: path("en", route), "pt-BR": path("pt", route), "x-default": path("en", route) } },
  openGraph: { type: "website", locale: lang === "en" ? "en_US" : "pt_BR", url: path(lang, route), siteName: profile.name, title, description, images: [{ url: image, width: 1200, height: 630, alt: title }] },
  icons: { icon: "/icon.svg" },
  twitter: { card: "summary_large_image" },
});

export const homeTitle = (lang: Lang) => `${profile.name} | ${profile.role[lang]} (${profile.stack})`;

export function PersonData({ lang }: { lang: Lang }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang === "en" ? "en" : "pt-BR",
    mainEntity: {
      "@type": "Person", name: profile.name, jobTitle: profile.role[lang], description: profile.intro[lang], url: SITE, image: `${SITE}/matheus-gomes.webp`,
      email: `mailto:${profile.email}`, sameAs: [profile.linkedin, profile.github],
      address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
      worksFor: { "@type": "Organization", name: "GovPass" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Tuiuti do Paraná" },
      knowsLanguage: ["pt-BR", "en"], knowsAbout: skills.map((s) => s.name),
      hasOccupation: jobs.map((j) => ({ "@type": "Role", roleName: j.title[lang], description: j.items.map((i) => i[lang]).join(" ") })),
      subjectOf: projects.map((p) => ({ "@type": "CreativeWork", name: p.name, description: p.summary[lang], url: `${SITE}${path(lang, `/projects/${p.slug}/`)}` })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
