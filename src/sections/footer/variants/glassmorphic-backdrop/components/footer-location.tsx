import type { FooterAddress } from "../../../schema";
import { FooterIcon } from "./footer-icons";
import styles from "../styles/footer-blocks.module.css";

interface FooterLocationProps {
  heading: string;
  addresses: FooterAddress[];
}

export function FooterLocation({ heading, addresses }: FooterLocationProps) {
  return (
    <div className={styles.location}>
      <h3 className={styles.colHeading}>{heading}</h3>
      <div className={styles.locationList}>
        {addresses.map((item) => (
          <div
            key={`${item.label}-${item.address}`}
            className={`${styles.locationRow} ${item.href ? styles.locationRowLink : ""}`}
          >
            <FooterIcon type={item.iconType ?? "location"} className={styles.locationIcon} />
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={styles.locationLink}
              >
                {item.address}
              </a>
            ) : (
              <p className={styles.locationText}>{item.address}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
