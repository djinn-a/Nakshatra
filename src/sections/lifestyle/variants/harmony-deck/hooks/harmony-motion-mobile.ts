// Single responsibility: 3D tuck-and-reveal stack transform math for mobile/tablet cards.

import type { CSSProperties } from "react";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function getMobileCardStyle(index: number, floatIndex: number, cardHeight = 302): CSSProperties {
  const delta = index - floatIndex;
  const pOut = clamp(-delta, 0, 1);
  const tuckT = pOut > 0.65 ? clamp((pOut - 0.65) / 0.32, 0, 1) : 0;
  const ty =
    delta < 0
      ? pOut <= 0.65
        ? -(pOut / 0.65) * 24
        : -24 * (1 - tuckT) + 12 * tuckT
      : delta * (cardHeight + 16);
  const scale = delta < 0 ? clamp(1 - pOut * 0.08, 0.92, 1) : 1;
  const opacity = delta < 0 ? clamp(1 - tuckT, 0, 1) : delta <= 1 ? 1 : 0;

  return {
    transform: `translate3d(0, ${ty.toFixed(2)}px, 0) scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`,
    transformOrigin: "center top",
    opacity: Number(opacity.toFixed(3)),
    zIndex: index + 1,
  };
}
