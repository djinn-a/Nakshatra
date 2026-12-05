// Single responsibility: Responsive smartphone mockup bezel framing the project showcase visual.
import styles from "../styles/banner-media.module.css";

export interface GetStartedMockupProps {
  readonly imageSrc: string;
}

export function GetStartedMockup({ imageSrc }: GetStartedMockupProps) {
  return (
    <div className={styles.mockupWrap}>
      <div className={styles.phoneFrame}>
        <span className={styles.phoneNotch} aria-hidden="true" />
        <img src={imageSrc} alt="Pipeline project display preview" className={styles.phoneImg} loading="eager" />
      </div>
    </div>
  );
}
