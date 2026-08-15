import { BUSINESS, DIRECTIONS_URL } from "../data";
import { PhoneIcon, WhatsappIcon, PinIcon } from "./Icons";
import { openWhatsApp, isWhatsappReady } from "../utils/whatsapp";
import "./FinalCTA.css";

export default function FinalCTA({ t }) {
  const whatsappReady = isWhatsappReady();

  return (
    <section className="final-cta">
      <div className="final-cta__bg" aria-hidden="true" />
      <div className="container final-cta__content reveal">
        <h2 className="final-cta__title">{t("cta.title")}</h2>
        <p className="final-cta__sub">{t("cta.sub")}</p>

        <div className="final-cta__actions">
          <a href={BUSINESS.phoneTel} className="btn btn-primary">
            <PhoneIcon width={16} height={16} />
            {t("cta.call")}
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
            {t("cta.whatsapp")}
          </button>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <PinIcon width={16} height={16} />
            {t("cta.visit")}
          </a>
        </div>
      </div>
    </section>
  );
}
