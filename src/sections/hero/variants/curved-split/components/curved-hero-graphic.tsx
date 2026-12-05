// Single responsibility: Dynamic useId() SVG clipPath concave cutout graphic for desktop and mobile.
import { useId } from "react";
import styles from "../styles/curved-graphic.module.css";

interface CurvedHeroGraphicProps {
  src: string;
  alt: string;
}

export function CurvedHeroGraphic({ src, alt }: Readonly<CurvedHeroGraphicProps>) {
  const uid = useId().replace(/:/g, "");
  const desktopId = `cs-curve-desktop-${uid}`;
  const mobileId = `cs-curve-mobile-${uid}`;

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" className={styles.clipDefs}>
        <defs>
          <clipPath id={desktopId} clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,1 L 0.96,1 C 0.56,0.82 0.14,0.44 0,0 Z" />
          </clipPath>
          <clipPath id={mobileId} clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.86 Q 0.5,1.06 0,0.86 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className={styles.wrapper} aria-hidden="true">
        <div className={styles.mobileFrame} style={{ clipPath: `url(#${mobileId})` }}>
          <img src={src} alt={alt} className={styles.image} />
        </div>
        <div className={styles.desktopFrame} style={{ clipPath: `url(#${desktopId})` }}>
          <img src={src} alt={alt} className={styles.image} />
        </div>
      </div>
    </>
  );
}
