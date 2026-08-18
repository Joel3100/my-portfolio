import type { IconType } from "react-icons";
import { FaTelegram, FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

export interface ContactLink {
  label: string;
  href: string;
  icon: IconType;
}

export const contactLinks: ContactLink[] = [
  { label: "Call", href: "tel:+251984744325", icon: FaPhone },
  { label: "Email", href: "mailto:eyuel.alemu05@gmail.com", icon: FaEnvelope },      
  { label: "Telegram", href: "https://t.me/@Yoel3100", icon: FaTelegram },
  { label: "WhatsApp", href: "https://wa.me/251984744325", icon: FaWhatsapp },
];
