import { BUSINESS } from "../data";
import { PhoneIcon, WhatsappIcon, PinIcon } from "./Icons";
import { openWhatsApp, isWhatsappReady } from "../utils/whatsapp";
import BookingForm from "./BookingForm";
import "./Membership.css";

export default function Membership({ t }) {
  const whatsappReady = isWhatsappReady();

  return (
    <section id="membership" className="section membership">
      <div className="container membership__layout">
        <div className="section-head reveal membership__intro">
          <span className="eyebrow">{t("membership.eyebrow")}</span>
          <h2 className="section-title">{t("membership.title")}</h2>
          <p className="section-note">{t("membership.sub")}</p>

          <div className="membership__actions">
            <a href={BUSINESS.phoneTel} className="btn btn-primary">
              <PhoneIcon width={16} height={16} />
              {t("membership.callBtn")}
            </a>
            <button
              type="button"
              className="btn btn-outline"
              data-disabled={!whatsappReady}
              aria-disabled={!whatsappReady}
              title={!whatsappReady ? t("membership.whatsappUnavailable") : undefined}
              onClick={() => openWhatsApp()}
            >
              <WhatsappIcon width={16} height={16} />
              {t("membership.whatsappBtn")}
            </button>
            <a href="#contact" className="btn btn-outline">
              <PinIcon width={16} height={16} />
              {t("membership.visitBtn")}
            </a>
          </div>
          {!whatsappReady && (
            <p className="membership__whatsapp-note">{t("membership.whatsappUnavailable")}</p>
          )}
        </div>

        <div className="membership-card reveal">
          <div className="membership-card__ribbon" />
          <span className="eyebrow">{BUSINESS.area}</span>
          <h3 className="membership-card__title">{t("membership.cardTitle")}</h3>
          <p className="membership-card__price">{t("membership.cardPrice")}</p>
          <ul className="membership-card__list">
            <li>{t("membership.include1")}</li>
            <li>{t("membership.include2")}</li>
            <li className="membership-card__list-note">{t("membership.include3")}</li>
          </ul>
          <p className="membership-card__confirm">{t("membership.confirmNote")}</p>
        </div>
      </div>

      <div className="container">
        <BookingForm t={t} />
      </div>
    </section>
  );
}
