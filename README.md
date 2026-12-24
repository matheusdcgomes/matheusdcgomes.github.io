# Portfolio

Personal site of Matheus de Carlo Gomes, junior backend developer. English at `/` and Portuguese at `/pt/`.

**Live:** https://matheusgomeesdev.github.io/

Static site made with Next.js, React and TypeScript, published to GitHub Pages by GitHub Actions.

- `src/data/content.ts`: all text, in both languages
- `scripts/public-files.mjs`: writes `llms.txt`, `resume.json`, `sitemap.xml` and `robots.txt` from the same content
- `src/components/Calendar.tsx`: contribution calendar, refreshed from the data in the [profile repository](https://github.com/MatheusGomeesDev/MatheusGomeesDev)

```bash
npm install
npm run dev
```
