// Writes the files that search engines and AI tools read: llms.txt, resume.json, sitemap.xml and robots.txt.
import { writeFileSync } from "node:fs";
import { jobs, profile, projects, REPOS_PUBLIC, SITE, skills, ui } from "../src/data/content.ts";

const l = "en";
const used = (s) => [s.govpass && `work: ${s.govpass[l]}`, s.saferoute && `capstone: ${s.saferoute[l]}`].filter(Boolean).join("; ");

writeFileSync("public/llms.txt", `# ${profile.name}

> ${profile.role[l]}. Main stack: ${profile.stack}. ${profile.intro[l]}

${profile.facts.map((f) => `- ${f.label[l]}: ${f.value[l]}`).join("\n")}
- Email: ${profile.email}

## Experience

${jobs.map((j) => `### ${j.title[l]}, GovPass (${j.period[l]})\n\n${j.items.map((i) => `- ${i.area[l]}: ${[i, ...(i.how ?? [])].map((x) => x[l]).join(" ")}${i.stack ? ` Stack: ${i.stack.join(", ")}.` : ""}`).join("\n")}`).join("\n\n")}

## Skills and where they were used

${skills.map((s) => `- ${s.name}: ${used(s)}`).join("\n")}

## Projects

${projects.map((p) => `- [${p.name}](${SITE}/projects/${p.slug}/): ${p.summary[l]} ${p.role[l]}`).join("\n")}
${REPOS_PUBLIC ? `- [SafeRoute API source code](${profile.github}/Safe-Route-API): Java, Spring Boot, PostgreSQL\n- [SafeRoute app source code](${profile.github}/Safe-Route-APP): Flutter\n` : ""}
## Links

- [Resume (PDF)](${SITE}/matheus-gomes-cv-en.pdf)
- [Resume (JSON)](${SITE}/resume.json)
- [LinkedIn](${profile.linkedin})
- [GitHub](${profile.github})
- [Portuguese version](${SITE}/pt/)
`);

writeFileSync("public/resume.json", JSON.stringify({
  $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
  basics: { name: profile.name, label: profile.role[l], email: profile.email, url: SITE, summary: profile.intro[l], location: { city: "Curitiba", region: "Paraná", countryCode: "BR" },
    profiles: [{ network: "LinkedIn", url: profile.linkedin }, { network: "GitHub", username: "matheusdcgomes", url: profile.github }] },
  work: [
    { name: "GovPass", position: jobs[0].title[l], startDate: "2026-01", highlights: jobs[0].items.map((i) => i[l]) },
    { name: "GovPass", position: jobs[1].title[l], startDate: "2025-06", endDate: "2025-12", highlights: jobs[1].items.map((i) => i[l]) },
  ],
  education: [{ institution: ui[l].school, area: ui[l].degree, studyType: "Technology degree (Tecnólogo)", startDate: "2024-06", endDate: "2026-12" }],
  skills: skills.map((s) => ({ name: s.name, keywords: [used(s)] })),
  languages: [{ language: "Portuguese", fluency: "Native" }, { language: "English", fluency: "Advanced" }],
  projects: projects.filter((p) => p.slug !== "govpass").map((p) => ({ name: p.name, description: `${p.summary[l]} ${p.role[l]}`, keywords: p.stack, startDate: "2026-08", endDate: "2026-12", url: `${SITE}/projects/${p.slug}/` })),
}, null, 2) + "\n");

const routes = ["/", "/skills/", "/contributions/", ...projects.map((p) => `/projects/${p.slug}/`)];
writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.flatMap((r) => [r, `/pt${r}`]).map((r) => `  <url><loc>${SITE}${r}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
