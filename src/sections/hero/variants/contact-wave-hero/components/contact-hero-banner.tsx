// Single responsibility: Responsive mobile/desktop full-bleed hero backdrop & bottom wave overlay.
import styles from "../styles/contact-wave-hero.module.css";
import { ContactHeroWaves } from "./contact-hero-waves";

interface ContactHeroBannerProps {
  desktopBgSrc: string;
  mobileBgSrc: string;
  bgAlt: string;
}

export function ContactHeroBanner({
  desktopBgSrc,
  mobileBgSrc,
  bgAlt,
}: Readonly<ContactHeroBannerProps>) {
  return (
    <div className={styles.banner} aria-hidden="true">
      <div className={styles.bgMobile}>
        <img src={mobileBgSrc} alt={bgAlt} loading="eager" className={styles.imgMobile} />
      </div>
      <div className={styles.bgDesktop}>
        <img src={desktopBgSrc} alt={bgAlt} loading="eager" className={styles.imgDesktop} />
      </div>
      <div className={styles.scrim} />
      <ContactHeroWaves />
    </div>
  );
}

