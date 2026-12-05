// Single responsibility: Responsive hero photo with mobile diagonal-curve cut and desktop S-curve wave veil.
import styles from "../styles/wave-shell.module.css";

export interface WaveBackgroundProps {
  readonly src: string;
  readonly alt: string;
}

export function WaveBackground({ src, alt }: WaveBackgroundProps) {
  return (
    <>
      <div className={styles.bgWrap}>
        <img src={src} alt={alt} className={styles.bgImg} loading="eager" />
        <div className={styles.mobileWaveWrap} aria-hidden="true">
          <svg viewBox="0 0 390 112" fill="none" preserveAspectRatio="none" className={styles.waveSvg}>
            <path d="M0 14C78 4 148 34 218 66C278 93 332 94 390 48V112H0V14Z" fill="var(--cw-bg)" />
          </svg>
        </div>
      </div>
      <div className={styles.desktopWaveWrap} aria-hidden="true">
        <svg viewBox="0 0 1440 540" fill="none" preserveAspectRatio="none" className={styles.waveSvg}>
          <path
            d="M0 18C260 6 460 110 740 245C940 340 1140 345 1440 168V540H0V18Z"
            fill="var(--cw-bg)"
          />
        </svg>
      </div>
    </>
  );
}
