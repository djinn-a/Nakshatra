import Link from "next/link";
import type { FooterSocialItem } from "../../../schema";
import styles from "../styles/content.module.css";
import { SocialGlyph } from "./social-glyph";

interface FooterBrandProps {
  readonly brandName: string;
  readonly logoSrc: string;
  readonly description: string;
  readonly socials: readonly FooterSocialItem[];
}

export function FooterBrand({ brandName, logoSrc, description, socials }: FooterBrandProps) {
  return (
    <div className={styles.brandCol}>
      <Link href="/" className={styles.logoLink} aria-label={brandName}>
        <img src={logoSrc} alt={brandName} className={styles.logoImg} />
      </Link>
      <p className={styles.description}>{description}</p>
      <div className={styles.socials}>
        {socials.map((item, idx) => (
          <a
            key={item.id}
            href={item.href}
            aria-label={item.label}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialBtn} ${idx === 0 ? styles.socialHighlight : ""}`}
          >
            <SocialGlyph type={item.iconType} />
          </a>
        ))}
      </div>
    </div>
  );
}
