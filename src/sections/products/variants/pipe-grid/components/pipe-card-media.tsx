// Single responsibility: Diagonal rounded-cutout product media using a unique React useId SVG clipPath.
import { useId } from "react";
import styles from "../styles/pipe-card.module.css";

const CUTOUT_PATH =
  "M 0.11 0 H 0.89 Q 1 0 1 0.11 V 0.87 Q 1 1 0.88 0.965 L 0.09 0.72 Q 0 0.69 0 0.58 V 0.11 Q 0 0 0.11 0 Z";

export interface PipeCardMediaProps {
  readonly src: string;
  readonly alt: string;
}

export function PipeCardMedia({ src, alt }: PipeCardMediaProps) {
  const clipId = `pipe-cut-${useId().replace(/:/g, "")}`;

  return (
    <div className={styles.mediaWrap}>
      <svg className={styles.clipSvg} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={CUTOUT_PATH} />
          </clipPath>
        </defs>
      </svg>
      <div className={styles.mediaClip} style={{ clipPath: `url(#${clipId})` }}>
        <img src={src} alt={alt} className={styles.mediaImg} loading="eager" />
      </div>
    </div>
  );
}
