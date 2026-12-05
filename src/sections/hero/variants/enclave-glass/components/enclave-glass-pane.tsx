// Single responsibility: Right-side frosted glass pane with unique useId() SVG mask text cutouts.
import { useId } from "react";
import desktopStyles from "../styles/enclave-desktop.module.css";

interface EnclaveGlassPaneProps {
  line1Right: string;
  line2Right: string;
}

export function EnclaveGlassPane({ line1Right, line2Right }: EnclaveGlassPaneProps) {
  const maskId = `enclave-glass-mask-${useId().replaceAll(":", "")}`;

  return (
    <div className={desktopStyles.glassPane}>
      <svg aria-hidden="true" className={desktopStyles.maskSvg}>
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="white" />
            <g className={desktopStyles.maskTextGroup}>
              {line1Right && (
                <text className={`${desktopStyles.maskWord} ${desktopStyles.firstGlassWord}`} x="6" y="50%" dominantBaseline="hanging" fill="black">
                  {line1Right}
                </text>
              )}
              {line2Right && (
                <text className={desktopStyles.maskWord} x="6" y="50%" dy="1.15em" dominantBaseline="hanging" fill="black">
                  {line2Right}
                </text>
              )}
            </g>
          </mask>
        </defs>
      </svg>
      <div aria-hidden="true" className={desktopStyles.glassSurface} style={{ WebkitMaskImage: `url(#${maskId})`, maskImage: `url(#${maskId})` }} />
    </div>
  );
}
