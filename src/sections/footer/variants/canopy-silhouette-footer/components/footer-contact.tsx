import { Mail, MapPin, Phone } from "lucide-react";
import type { FooterAddress } from "../../../schema";
import styles from "../styles/content.module.css";

interface FooterContactProps {
  readonly heading: string;
  readonly addresses: readonly FooterAddress[];
}

function ContactIcon({ type }: { readonly type: FooterAddress["iconType"] }) {
  if (type === "phone") return <Phone size={16} className={styles.contactIcon} aria-hidden="true" />;
  if (type === "email") return <Mail size={16} className={styles.contactIcon} aria-hidden="true" />;
  return <MapPin size={16} className={styles.contactIcon} aria-hidden="true" />;
}

export function FooterContact({ heading, addresses }: FooterContactProps) {
  return (
    <div className={styles.contactCol}>
      <h4 className={styles.heading}>{heading}</h4>
      <ul className={styles.contactList}>
        {addresses.map((item) => (
          <li key={`${item.label}-${item.address}`} className={styles.contactRow}>
            <ContactIcon type={item.iconType} />
            {item.href ? (
              <a href={item.href} className={styles.link}>
                {item.address}
              </a>
            ) : (
              <span className={styles.addressText}>{item.address}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
