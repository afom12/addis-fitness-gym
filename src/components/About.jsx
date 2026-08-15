import { BUSINESS, ABOUT_IMAGE } from "../data";
import { PinIcon, PhoneIcon } from "./Icons";
import "./About.css";

export default function About({ t }) {
  return (
    <section id="about" className="section about">
      <div className="container about__layout">
        <div className="reveal">
          <span className="eyebrow">{t("about.eyebrow")}</span>
          <h2 className="section-title about__title">{t("about.title")}</h2>
          <p className="about__body">{t("about.body")}</p>
          <div className="about__meta">
            <span>
              <PinIcon width={15} height={15} /> {BUSINESS.area}
            </span>
            <a href={BUSINESS.phoneTel}>
              <PhoneIcon width={15} height={15} /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="about__panel reveal">
          <img src={ABOUT_IMAGE} alt="" loading="lazy" />
          <div className="about__panel-overlay" aria-hidden="true">
            <div className="flag-rule">
              <span className="g" />
              <span className="y" />
              <span className="r" />
            </div>
            <span className="about__panel-word">ADDIS</span>
            <span className="about__panel-word about__panel-word--accent">FITNESS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
