import styles from "../styles/footer-blocks.module.css";

interface FooterBrandProps {
  brandName: string;
  logoUrl?: string;
  description: string;
}

export function FooterBrand({ brandName, logoUrl, description }: FooterBrandProps) {
  return (
    <div className={styles.brand}>
      <a href="#hero" className={styles.logoLink} aria-label={`${brandName} Home`}>
        {logoUrl ? (
          <img src={logoUrl} alt={brandName} className={styles.logoImg} />
        ) : (
          <span className={styles.brandWordmark}>{brandName}</span>
        )}
      </a>
      <p className={styles.brandDesc}>{description}</p>
    </div>
  );
}
