import { useEffect, useState } from "react";
import { GALLERY_IMAGES } from "../data";
import { CloseIcon } from "./Icons";
import "./Gallery.css";

export default function Gallery({ t }) {
  const [activeId, setActiveId] = useState(null);
  const active = GALLERY_IMAGES.find((img) => img.id === activeId) || null;

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="section gallery">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">{t("gallery.eyebrow")}</span>
          <h2 className="section-title">{t("gallery.title")}</h2>
          <p className="section-note">{t("gallery.note")}</p>
        </div>

        <div className="gallery__grid">
          {GALLERY_IMAGES.map((img, i) => (
            <button
              type="button"
              key={img.id}
              className={`gallery__cell gallery__cell--${img.span} reveal`}
              style={{ transitionDelay: `${(i % 4) * 60}ms` }}
              onClick={() => setActiveId(img.id)}
            >
              <img src={img.src} alt={t(img.captionKey)} loading="lazy" />
              <span className="gallery__caption">{t(img.captionKey)}</span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActiveId(null)}>
          <button
            type="button"
            className="lightbox__close"
            aria-label="Close"
            onClick={() => setActiveId(null)}
          >
            <CloseIcon width={22} height={22} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={t(active.captionKey)} />
            <figcaption>{t(active.captionKey)}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
