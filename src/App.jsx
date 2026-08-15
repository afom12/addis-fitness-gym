import { useCallback, useEffect, useMemo, useState } from "react";
import { TRANSLATIONS } from "./translations";
import { useReveal } from "./hooks/useReveal";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Programs from "./components/Programs";
import Membership from "./components/Membership";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Location from "./components/Location";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState("en");

  const t = useCallback(
    (key) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key,
    [lang]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t("meta.title");

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", t("meta.desc"));
  }, [lang, t]);

  useReveal([lang]);

  const sections = useMemo(
    () => [Hero, TrustStrip, Programs, Membership, WhyChooseUs, Gallery, About, Location, FinalCTA],
    []
  );

  return (
    <>
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main id="main">
        {sections.map((Section, i) => (
          <Section t={t} key={i} />
        ))}
      </main>
      <Footer t={t} />
    </>
  );
}
