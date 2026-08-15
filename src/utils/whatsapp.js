import { WHATSAPP_NUMBER } from "../data";

const DEFAULT_MESSAGE =
  "Hello Addis Fitness Gym, I found your website and would like to know more about membership and training options.";

export function isWhatsappReady() {
  return WHATSAPP_NUMBER.trim().length > 0;
}

// Opens WhatsApp with a pre-filled inquiry message. Does nothing if no real
// number has been confirmed yet, so a placeholder button can never send a
// message to a wrong or fake number.
export function openWhatsApp(message = DEFAULT_MESSAGE) {
  if (!isWhatsappReady()) return;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
