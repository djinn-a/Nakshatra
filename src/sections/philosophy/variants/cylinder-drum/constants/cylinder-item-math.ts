// Single responsibility: True 3D barrel trigonometry, optical depth-of-field blur, and focal line math.

import { STOPS } from "./cylinder-progress";

export interface CylinderItemStyle {
  readonly transform: string;
  readonly opacity: string;
  readonly filter: string;
  readonly zIndex: string;
  readonly lineScaleY: string;
  readonly activeStrength: number;
}

const DEG_TO_RAD = Math.PI / 180;

export function computeCylinderItemStyle(
  index: number, activeProgress: number, containProgress: number,
  isLast: boolean, isMobile = false, blurScale = 1,
): CylinderItemStyle {
  const delta = index - activeProgress;
  const absDelta = Math.abs(delta);
  const clamped = Math.max(-1.45, Math.min(1.45, delta));
  const angleDeg = clamped * (isMobile ? 28 : 36);
  const angleRad = angleDeg * DEG_TO_RAD;
  const radius = isMobile ? 190 : 235;
  const y = radius * Math.sin(angleRad);
  const z = radius * (Math.cos(angleRad) - 1);
  const tiltDeg = isMobile ? -angleDeg : -clamped * 24;
  const scale = Math.max(isMobile ? 0.88 : 0.86, 1 - absDelta * (isMobile ? 0.08 : 0.095));
  const opacity = absDelta <= 0.14 ? 1 : absDelta <= 1.0 ? 1 - ((absDelta - 0.14) / 0.86) * 0.66 : absDelta < 1.28 ? 0.34 * (1 - (absDelta - 1.0) / 0.28) : 0;
  const blurPx = (absDelta <= 0.16 ? 0 : Math.min(2.6, (absDelta - 0.16) * 2.1)) * blurScale;
  const brightness = absDelta <= 0.16 ? 1 : Math.max(0.88, 1 - (absDelta - 0.16) * 0.11);
  const filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)})` : "none";
  const inP = Math.max(0, Math.min(1, (containProgress - (STOPS[index] ?? 0)) / 0.18));
  const outP = isLast ? 0 : Math.max(0, Math.min(1, (containProgress - (STOPS[index + 1] ?? 1)) / 0.18));
  const translateY = isMobile ? `calc(${y.toFixed(2)}px - 50%)` : `${y.toFixed(2)}px`;
  const rotY = isMobile ? "" : " rotateY(-6.5deg)";
  return {
    transform: `translate3d(0, ${translateY}, ${z.toFixed(2)}px) rotateX(${tiltDeg.toFixed(2)}deg)${rotY} scale(${scale.toFixed(3)})`,
    opacity: opacity.toFixed(3),
    filter,
    zIndex: String(Math.round(100 - absDelta * 25)),
    lineScaleY: Math.max(0, Math.min(1, inP * (1 - outP))).toFixed(3),
    activeStrength: Math.max(0, Math.min(1, 1 - absDelta / 0.55)),
  };
}
