"use client";
import { useEffect, useState } from "react";
import { ui, type Lang } from "@/data/content";
import savedGithub from "@/data/github.json";
import savedGitlab from "@/data/gitlab.json";

type Days = Record<string, number>;
const DAY = 86400000;
const SOURCE = "https://raw.githubusercontent.com/matheusdcgomes/matheusdcgomes/main/data";
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 7 ? 3 : 4);

export function Calendar({ lang, end, months = false }: { lang: Lang; end: string; months?: boolean }) {
  const t = ui[lang];
  const [data, setData] = useState<{ github: Days; gitlab: Days; end: string; live: boolean }>({ github: savedGithub, gitlab: savedGitlab, end, live: false });

  useEffect(() => {
    const load = (name: string) => fetch(`${SOURCE}/${name}.json`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    Promise.all([load("github"), load("gitlab")])
      .then(([github, gitlab]) => setData({ github, gitlab, end: iso(Date.now()), live: true }))
      .catch(() => undefined);
  }, []);

  const last = Date.parse(data.end);
  const first = last - 547 * DAY;
  const start = first - new Date(first).getUTCDay() * DAY;
  const locale = lang === "en" ? "en-US" : "pt-BR";
  const days = Array.from({ length: Math.round((last - first) / DAY) + 1 }, (_, i) => {
    const time = first + i * DAY;
    const key = iso(time);
    return { time, key, count: (data.github[key] ?? 0) + (data.gitlab[key] ?? 0), column: Math.floor((time - start) / DAY / 7) };
  });
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;
  const byMonth = Object.entries(days.reduce<Days>((all, d) => ({ ...all, [d.key.slice(0, 7)]: (all[d.key.slice(0, 7)] ?? 0) + d.count }), {}));
  const monthName = (key: string, year: boolean) =>
    new Date(`${key}-01T00:00:00Z`).toLocaleDateString(locale, { month: year ? "long" : "short", ...(year ? { year: "numeric" } : {}), timeZone: "UTC" }).replace(".", "");
  const labels = days.filter((d) => d.key.endsWith("-01") && d.column > 0);
  const width = (days[days.length - 1].column + 1) * 10;

  return (
    <div>
      <dl className="numbers">
        {([[total, t.contribTitle], [active, t.activeDays]] as const).map(([n, label]) => <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
      </dl>
      <div className="cal" tabIndex={0} role="region" aria-label={t.contributions}>
        <svg viewBox={`0 0 ${width} 88`} role="img" aria-label={`${total} ${t.contribTitle}`}>
          {labels.map((d) => <text key={d.key} x={d.column * 10} y={10}>{monthName(d.key.slice(0, 7), false)}</text>)}
          {days.map((d) => (
            <rect key={d.key} x={d.column * 10} y={18 + new Date(d.time).getUTCDay() * 10} width={8} height={8} rx={1.5} fill={`var(--g${level(d.count)})`}>
              {data.live && <title>{`${d.key}: ${d.count}`}</title>}
            </rect>
          ))}
        </svg>
      </div>
      <div className="legend" aria-hidden="true"><span>{t.less}</span>{[0, 1, 2, 3, 4].map((n) => <i key={n} style={{ background: `var(--g${n})` }} />)}<span>{t.more}</span></div>
      <p className="note">{t.contribText} {t.updated} {data.end}.</p>
      {months && (
        <details>
          <summary>{t.seeMonths}</summary>
          <table className="months">
            <thead><tr><th scope="col">{t.month}</th><th scope="col">{t.total}</th></tr></thead>
            <tbody>{byMonth.map(([key, n]) => <tr key={key}><th scope="row">{monthName(key, true)}</th><td>{n}</td></tr>)}</tbody>
          </table>
        </details>
      )}
    </div>
  );
}
