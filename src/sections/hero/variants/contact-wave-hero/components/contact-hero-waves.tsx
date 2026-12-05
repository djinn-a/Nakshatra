// Single responsibility: Theme-adaptive concave desktop & mobile SVG hero bottom waves.
import styles from "../styles/contact-wave-hero.module.css";

const MOBILE_WAVE_PATH =
  "M2160 371H0V0Q540 166 1080 166Q1620 166 2160 0V371Z";

const DESKTOP_WAVE_PATH =
  "M2160 200H0V0C360 60.8 720 91.2 1080 91.2C1440 91.2 1800 60.8 2160 0V200Z";

export function ContactHeroWaves() {
  return (
    <>
      <svg
        width={2160}
        height={371}
        viewBox="0 0 2160 371"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={styles.waveMobile}
      >
        <path d={MOBILE_WAVE_PATH} fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </svg>
      <svg
        width={2160}
        height={200}
        viewBox="0 0 2160 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={styles.waveDesktop}
      >
        <path d={DESKTOP_WAVE_PATH} fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </svg>
    </>
  );
}

