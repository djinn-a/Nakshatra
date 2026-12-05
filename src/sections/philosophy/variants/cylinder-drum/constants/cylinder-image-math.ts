// Single responsibility: Synchronized 3D Concave Panorama image drum transform computation.

export interface CylinderImageStyle {
  readonly transform: string;
  readonly opacity: string;
  readonly filter: string;
  readonly zIndex: string;
}

const IMG_RADIUS_PX = 210;
const IMG_STEP_ANGLE_DEG = 22;
const DEG_TO_RAD = Math.PI / 180;

export function computeCylinderImageStyle(index: number, activeProgress: number, blurScale = 1): CylinderImageStyle {
  const delta = index - activeProgress;
  const absDelta = Math.abs(delta);
  const clampedDelta = Math.max(-1.35, Math.min(1.35, delta));

  const opacity = Math.max(0, Math.min(1, 1 - Math.max(0, absDelta - 0.08) / 0.82));
  const blurPx = (absDelta <= 0.12 ? 0 : Math.min(4.5, (absDelta - 0.12) * 4.2)) * blurScale;
  const angleRad = clampedDelta * IMG_STEP_ANGLE_DEG * DEG_TO_RAD;
  const y = IMG_RADIUS_PX * Math.sin(angleRad) * 0.58;
  const z = IMG_RADIUS_PX * (Math.cos(angleRad) - 1) * 0.75;
  const tiltX = -clampedDelta * 16;
  const scale = Math.max(0.88, 1 - absDelta * 0.08);

  return {
    transform: `translate3d(0, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(7.5deg) scale(${scale.toFixed(3)})`,
    opacity: opacity.toFixed(3),
    filter: blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : "none",
    zIndex: String(Math.round(50 - absDelta * 15)),
  };
}
