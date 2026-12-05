import type { FooterSocialItem } from "../../../schema";
import { FooterIcon } from "./footer-icons";
import styles from "../styles/footer-blocks.module.css";

interface FooterSocialsProps {
  heading?: string;
  socials: FooterSocialItem[];
}

export function FooterSocials({ heading, socials }: FooterSocialsProps) {
  return (
    <div className={styles.socials}>
      {heading ? <h3 className={`${styles.colHeading} ${styles.socialsHeading}`}>{heading}</h3> : null}
      <div className={styles.socialsGrid}>
        {socials.map((item) => (
          <a
            key={item.id || item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={styles.socialBtn}
          >
            <FooterIcon type={item.iconType ?? "linkedin"} className={styles.socialIcon} />
          </a>
        ))}
      </div>
    </div>
  );
}
