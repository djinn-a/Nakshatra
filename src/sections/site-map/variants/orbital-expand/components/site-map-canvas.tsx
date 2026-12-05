// Single responsibility: Nested map reveal + expand canvas with dual golden laser scan-line overlay.

import canvasStyles from "../styles/site-map-canvas.module.css";
import scanStyles from "../styles/site-map-scan.module.css";

interface SiteMapCanvasProps {
  readonly src: string;
  readonly alt: string;
}

export function SiteMapCanvas({ src, alt }: SiteMapCanvasProps) {
  return (
    <div className={canvasStyles.mapReveal}>
      <div className={canvasStyles.mapCanvasBox}>
        <div className={scanStyles.mapFrame}>
          <img
            src={src}
            alt={alt}
            width={2170}
            height={725}
            loading="lazy"
            decoding="async"
            className={canvasStyles.mapImage}
          />
          <div aria-hidden="true" className={scanStyles.scanOverlay}>
            <span className={`${scanStyles.scanBeam} ${scanStyles.scanBeamHandoff}`} />
            <span className={`${scanStyles.scanBeam} ${scanStyles.scanBeamExpand}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
