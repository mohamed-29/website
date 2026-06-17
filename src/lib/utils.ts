import { WHATSAPP, WHATSAPP_MSG_EN, WHATSAPP_MSG_AR, EMAIL } from "./content";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function waLink(lang: "en" | "ar"): string {
  const msg = lang === "ar" ? WHATSAPP_MSG_AR : WHATSAPP_MSG_EN;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export function emailLink(): string {
  const subject = encodeURIComponent("Course enquiry — Mohamed Hassan");
  return `mailto:${EMAIL}?subject=${subject}`;
}
