import { WHY_ITEMS } from "../data";
import { WHY_ICONS } from "./Icons";
import "./WhyChooseUs.css";

export default function WhyChooseUs({ t }) {
  return (
    <section className="section why">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">{t("why.eyebrow")}</span>
          <h2 className="section-title">{t("why.title")}</h2>
        </div>

        <div className="why__grid">
          {WHY_ITEMS.map((item, i) => {
            const Icon = WHY_ICONS[item.icon];
            return (
              <div className="why__item reveal" key={item.id} style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="why__icon">
                  <Icon width={22} height={22} />
                </div>
                <h3 className="why__title">{t(item.titleKey)}</h3>
                <p className="why__desc">{t(item.descKey)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
