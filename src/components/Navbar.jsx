import { useEffect, useState } from "react";
import { BUSINESS, NAV_ITEMS } from "../data";
import { MenuIcon, CloseIcon } from "./Icons";
import "./Navbar.css";

export default function Navbar({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--solid" : ""}`}>
      <a className="skip-link" href="#main">
        {t("nav.skip")}
      </a>
      <div className="navbar__row container">
        <a href="#home" className="navbar__brand" onClick={handleNavClick}>
          <span className="navbar__brand-main">{BUSINESS.shortName}</span>
          <span className="navbar__brand-sub">{BUSINESS.tag}</span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__lang" role="group" aria-label="Language">
            <button
              type="button"
              className={lang === "en" ? "is-active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              className={lang === "am" ? "is-active" : ""}
              onClick={() => setLang("am")}
            >
              አማ
            </button>
          </div>
          <a href="#membership" className="btn btn-primary navbar__cta">
            {t("nav.cta")}
          </a>
          <button
            type="button"
            className="navbar__burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
          </button>
        </div>
      </div>

      <div className={`navbar__mobile ${open ? "is-open" : ""}`}>
        <nav aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={handleNavClick}>
              {t(item.key)}
            </a>
          ))}
        </nav>
        <a href="#membership" className="btn btn-primary" onClick={handleNavClick}>
          {t("nav.cta")}
        </a>
      </div>
    </header>
  );
}
