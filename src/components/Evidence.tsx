import { Fragment } from "react";
import { groups, path, skills, ui, type Lang, type Skill } from "@/data/content";

export function Evidence({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const cell = (label: string, text?: Record<Lang, string>) =>
    text ? <td className="yes" data-label={label}>{text[lang]}</td> : <td className="no">{t.notUsed}</td>;
  return (
    <table className="evidence">
      <thead><tr><th scope="col">{t.skill}</th><th scope="col">{t.atWork}</th><th scope="col">{t.capstone}</th></tr></thead>
      <tbody>
        {(Object.keys(groups) as Skill["group"][]).map((group) => (
          <Fragment key={group}>
            <tr className="grouprow"><th colSpan={3} scope="rowgroup">{groups[group][lang]}</th></tr>
            {skills.filter((s) => s.group === group).map((s) => (
              <tr key={s.slug}>
                <th scope="row"><a href={path(lang, `/skills/#${s.slug}`)}>{s.name}</a></th>
                {cell(t.atWork, s.govpass)}
                {cell(t.capstone, s.saferoute)}
              </tr>
            ))}
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}
