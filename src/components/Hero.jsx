import { BUSINESS, HERO_IMAGE } from "../data";
import { PhoneIcon, PinIcon, ArrowIcon } from "./Icons";
import "./Hero.css";

export default function Hero({ t }) {
  return (
    <section id="home" className="hero">
      <div className="hero__image-panel" aria-hidden="true">
        <img src={HERO_IMAGE} alt="" loading="eager" />
        <div className="hero__image-overlay" />
      </div>

      <div className="hero__content container">
        <p className="hero__demo-note">{t("hero.demoNote")}</p>

        <div className="hero__eyebrow eyebrow">
          <PinIcon width={14} height={14} />
          {t("hero.eyebrow")}
        </div>

        <h1 className="hero__headline">
          <span>{t("hero.headline1")}</span>
          <span className="hero__headline-accent">{t("hero.headline2")}</span>
        </h1>

        <p className="hero__sub">{t("hero.sub")}</p>

        <div className="hero__ctas">
          <a href="#membership" className="btn btn-primary">
            {t("hero.ctaPrimary")}
            <ArrowIcon width={16} height={16} />
          </a>
          <a href={BUSINESS.phoneTel} className="btn btn-outline">
            <PhoneIcon width={16} height={16} />
            {t("hero.ctaSecondary")}
          </a>
        </div>

        <div className="hero__meta">
          <span>
            <PinIcon width={14} height={14} /> {BUSINESS.area}
          </span>
          <span className="hero__meta-divider" aria-hidden="true" />
          <a href={BUSINESS.phoneTel}>
            <PhoneIcon width={14} height={14} /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
