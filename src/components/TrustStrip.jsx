import { BUSINESS } from "../data";
import { FlameIcon } from "./Icons";
import "./TrustStrip.css";

export default function TrustStrip({ t }) {
  const items = [
    { value: "CMC", label: t("trust.location") },
    { value: BUSINESS.phoneDisplay, label: t("trust.phoneLabel") },
    { value: t("trust.walkinValue"), label: t("trust.walkin") },
  ];

  return (
    <div className="trust-strip">
      <div className="trust-strip__row container">
        {items.map((item) => (
          <div className="trust-strip__item" key={item.label}>
            <span className="trust-strip__value">{item.value}</span>
            <span className="trust-strip__label">{item.label}</span>
          </div>
        ))}
        <div className="trust-strip__item trust-strip__item--tag">
          <FlameIcon width={20} height={20} />
          <span className="trust-strip__label">{t("trust.community")}</span>
        </div>
      </div>
    </div>
  );
}
