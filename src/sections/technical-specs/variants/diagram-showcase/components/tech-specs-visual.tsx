// Single responsibility: Breakpoint-swapping desktop/mobile diagram visual or placeholder box.
import styles from "../styles/tech-specs.module.css";

interface Props {
  visualMode: "images" | "placeholder";
  desktopImageSrc: string;
  mobileImageSrc: string;
  imageAlt: string;
  placeholderLabel?: string;
}

export function TechSpecsVisual({ visualMode, desktopImageSrc, mobileImageSrc, imageAlt, placeholderLabel }: Readonly<Props>) {
  if (visualMode === "placeholder") {
    return <div className={styles.placeholder}>{placeholderLabel || "Technical specification diagram"}</div>;
  }
  return (
    <>
      <div className={styles.desktopWrap}>
        <img src={desktopImageSrc} alt={imageAlt} width={1320} height={528} loading="lazy" className={styles.desktopImg} />
      </div>
      <div className={styles.mobileWrap}>
        <img src={mobileImageSrc} alt={imageAlt} width={1125} height={1328} loading="lazy" className={styles.mobileImg} />
      </div>
    </>
  );
}
