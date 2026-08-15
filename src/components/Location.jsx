import { BUSINESS, DIRECTIONS_URL, MAP_EMBED_URL } from "../data";
import { PinIcon, PhoneIcon, FacebookIcon, ArrowIcon } from "./Icons";
import "./Location.css";

export default function Location({ t }) {
  return (
    <section id="contact" className="section location">
      <div className="container location__layout">
        <div className="location__map reveal">
          <iframe
            title="Addis Fitness Gym location"
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="reveal">
          <span className="eyebrow">{t("location.eyebrow")}</span>
          <h2 className="section-title">{t("location.title")}</h2>

          <ul className="location__details">
            <li>
              <PinIcon width={18} height={18} />
              <span>{t("location.address")}</span>
            </li>
            <li>
              <PhoneIcon width={18} height={18} />
              <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>
            </li>
            <li>
              <FacebookIcon width={18} height={18} />
              <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer">
                {t("footer.facebook")}
              </a>
            </li>
          </ul>

          <div className="location__actions">
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {t("location.directionsBtn")}
              <ArrowIcon width={16} height={16} />
            </a>
            <a href={BUSINESS.phoneTel} className="btn btn-outline">
              <PhoneIcon width={16} height={16} />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
