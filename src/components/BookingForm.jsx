import { useState } from "react";
import { BUSINESS, PROGRAMS } from "../data";
import { openWhatsApp, isWhatsappReady } from "../utils/whatsapp";
import { PhoneIcon, ArrowIcon } from "./Icons";
import "./BookingForm.css";

const initialForm = { name: "", phone: "", program: "", note: "" };

export default function BookingForm({ t }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null); // null | "success" | "error"
  const whatsappReady = isWhatsappReady();

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const buildMessage = () => {
    const lines = [
      `Hello ${BUSINESS.name}, I'd like to book a membership.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
    ];
    if (form.program) lines.push(`Program: ${form.program}`);
    if (form.note.trim()) lines.push(`Note: ${form.note.trim()}`);
    return lines.join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setStatus("error");
      return;
    }

    if (whatsappReady) {
      openWhatsApp(buildMessage());
      setStatus("success");
    }
  };

  return (
    <div className="booking reveal">
      <div className="booking__head">
        <span className="eyebrow">{t("booking.eyebrow")}</span>
        <h3 className="booking__title">{t("booking.title")}</h3>
        <p className="section-note">{t("booking.sub")}</p>
      </div>

      <form className="booking__form" onSubmit={handleSubmit} noValidate>
        <div className="booking__field">
          <label htmlFor="booking-name">{t("booking.nameLabel")}</label>
          <input
            id="booking-name"
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder={t("booking.namePlaceholder")}
            autoComplete="name"
          />
        </div>

        <div className="booking__field">
          <label htmlFor="booking-phone">{t("booking.phoneLabel")}</label>
          <input
            id="booking-phone"
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder={t("booking.phonePlaceholder")}
            autoComplete="tel"
          />
        </div>

        <div className="booking__field">
          <label htmlFor="booking-program">{t("booking.programLabel")}</label>
          <select id="booking-program" value={form.program} onChange={update("program")}>
            <option value="">{t("booking.programPlaceholder")}</option>
            {PROGRAMS.map((p) => (
              <option key={p.id} value={t(p.titleKey)}>
                {t(p.titleKey)}
              </option>
            ))}
            <option value="">{t("booking.programOther")}</option>
          </select>
        </div>

        <div className="booking__field booking__field--wide">
          <label htmlFor="booking-note">{t("booking.noteLabel")}</label>
          <textarea
            id="booking-note"
            rows={3}
            value={form.note}
            onChange={update("note")}
            placeholder={t("booking.notePlaceholder")}
          />
        </div>

        <div className="booking__submit-row">
          {whatsappReady ? (
            <button type="submit" className="btn btn-primary">
              {t("booking.submitBtn")}
              <ArrowIcon width={16} height={16} />
            </button>
          ) : (
            <a href={BUSINESS.phoneTel} className="btn btn-primary">
              <PhoneIcon width={16} height={16} />
              {t("booking.submitBtnCall")}
            </a>
          )}

          {status === "success" && <p className="booking__note booking__note--ok">{t("booking.successNote")}</p>}
          {status === "error" && <p className="booking__note booking__note--err">{t("booking.errorNote")}</p>}
          {!whatsappReady && status !== "error" && (
            <p className="booking__note">{t("booking.unavailableNote")}</p>
          )}
        </div>
      </form>
    </div>
  );
}
