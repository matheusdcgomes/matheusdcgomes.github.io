import { groups, skillName, skills, ui, type Lang, type Skill } from "@/data/content";
import { Tech } from "./Tech";

export function Evidence({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <>
      <ul className="key">
        <li><i className="work" aria-hidden="true" />{t.atWork}</li>
        <li><i className="capstone" aria-hidden="true" />{t.capstone}</li>
      </ul>
      <div className="skills">
        {(Object.keys(groups) as Skill["group"][]).map((group) => (
          <section key={group}>
            <h3 className="group">{groups[group][lang]}</h3>
            {skills.filter((s) => s.group === group).map((s) => (
              <div className="skill" id={s.slug} key={s.slug}>
                <h4><Tech name={s.name} size={30} />{skillName(lang, s.name)}</h4>
                <ul>
                  {s.govpass && <li><i className="work" aria-hidden="true" /><span className="sr">{t.atWork}: </span>{s.govpass[lang]}</li>}
                  {s.saferoute && <li><i className="capstone" aria-hidden="true" /><span className="sr">{t.capstone}: </span>{s.saferoute[lang]}</li>}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
