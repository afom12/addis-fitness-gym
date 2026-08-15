import { BUSINESS, NAV_ITEMS } from "../data";
import { FacebookIcon } from "./Icons";
import "./Footer.css";

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <span className="footer__brand-main">{BUSINESS.shortName}</span>
          <p className="footer__tagline">{t("footer.tagline")}</p>
          <div className="flag-rule">
            <span className="g" />
            <span className="y" />
            <span className="r" />
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="footer__contact">
          <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>
          <span>{BUSINESS.area}</span>
          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
          >
            <FacebookIcon width={16} height={16} />
            {t("footer.facebook")}
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>{t("footer.rights")}</p>
      </div>
    </footer>
  );
}
