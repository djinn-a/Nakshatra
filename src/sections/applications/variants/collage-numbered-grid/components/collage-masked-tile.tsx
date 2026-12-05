"use client";
// Single responsibility: SVG-clipped collage tile using unique React useId() clipPath.

import { useId } from "react";
import type { CollageTileSpec } from "../constants/collage-paths";
import styles from "../styles/collage-stage.module.css";

interface Props {
  spec: CollageTileSpec;
  imageSrc: string;
  tileClass: string;
}

export function CollageMaskedTile({ spec, imageSrc, tileClass }: Readonly<Props>) {
  const uid = useId().replace(/:/g, "");
  const clipId = `cng-${spec.key}-${uid}`;

  return (
    <div className={tileClass} role="img" aria-label={spec.alt}>
      <svg viewBox={spec.viewBox} preserveAspectRatio="none" className={styles.tileSvg} aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d={spec.path} />
          </clipPath>
        </defs>
        <image
          href={imageSrc}
          width={spec.width}
          height={spec.height}
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </div>
  );
}
