import { PROGRAMS } from "../data";
import { PROGRAM_ICONS } from "./Icons";
import "./Programs.css";

export default function Programs({ t }) {
  return (
    <section id="programs" className="section programs">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">{t("programs.eyebrow")}</span>
          <h2 className="section-title">{t("programs.title")}</h2>
          <p className="section-note">{t("programs.note")}</p>
        </div>

        <div className="programs__grid">
          {PROGRAMS.map((program, i) => {
            const Icon = PROGRAM_ICONS[program.icon];
            return (
              <article
                className="program-card reveal"
                key={program.id}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="program-card__media" aria-hidden="true">
                  <img src={program.image} alt="" loading="lazy" />
                </div>
                <span className="program-card__tag">{t("programs.tag")}</span>
                <Icon className="program-card__icon" width={30} height={30} />
                <h3 className="program-card__title">{t(program.titleKey)}</h3>
                <p className="program-card__desc">{t(program.descKey)}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
