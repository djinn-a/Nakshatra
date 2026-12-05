import { Globe, MessageCircle, Youtube } from "lucide-react";
import content from "../styles/content.module.css";

export function FooterSocials() {
  return (
    <ul className={content.social}>
      <li><a href="#x" aria-label="Social" className={content.socialChip}><Globe size={18} /></a></li>
      <li><a href="#whatsapp" aria-label="WhatsApp" className={content.socialChip}><MessageCircle size={18} /></a></li>
      <li><a href="#youtube" aria-label="YouTube" className={content.socialChip}><Youtube size={18} /></a></li>
    </ul>
  );
}
