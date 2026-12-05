// Single responsibility: Computes GPU styles and executes zero-re-render rAF DOM mutations.

import type { CSSProperties } from "react";
import { getMobileCardStyle } from "./harmony-motion-mobile";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function getReelCardStyle(
  index: number,
  floatIndex: number,
  isMobile = false,
  mobileCardHeight = 302,
): { cardStyle: CSSProperties; imageStyle: CSSProperties } {
  if (isMobile) return { cardStyle: getMobileCardStyle(index, floatIndex, mobileCardHeight), imageStyle: { transform: "none" } };
  const delta = index - floatIndex, pOut = clamp(-delta, 0, 1);
  const tuckT = pOut > 0.65 ? clamp((pOut - 0.65) / 0.32, 0, 1) : 0;
  const ty = delta < 0 ? (pOut <= 0.65 ? -(pOut / 0.65) * 24 : -24 * (1 - tuckT) + 12 * tuckT) : delta * 400;
  const scale = delta < 0 ? clamp(1 - pOut * 0.08, 0.92, 1) : 1;
  const opacity = delta < 0 ? clamp(1 - tuckT, 0, 1) : clamp(1.35 - delta * 0.4, 0, 1);
  return {
    cardStyle: { transform: `translate3d(0, ${ty.toFixed(2)}px, 0) scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`, opacity: Number(opacity.toFixed(3)), zIndex: index + 1 },
    imageStyle: { transform: "none" },
  };
}

export function getSideCopyStyle(index: number, floatIndex: number): CSSProperties {
  const delta = index - floatIndex, opacity = clamp(1 - Math.abs(delta) * 1.45, 0, 1);
  return { opacity: Number(opacity.toFixed(3)), transform: `translate3d(0, calc(-50% + ${(delta * 54).toFixed(2)}px), 0)`, pointerEvents: opacity > 0.4 ? "auto" : "none" };
}

export function applyHarmonyDomFrame(sectionEl: HTMLElement, floatIndex: number, isMobile = false): void {
  const root = sectionEl.querySelector<HTMLElement>(isMobile ? "[data-hd-mobile]" : "[data-hd-desktop]");
  if (!root) return;
  const mobileH = isMobile ? root.querySelector<HTMLElement>("[data-hd-card]")?.offsetHeight ?? 302 : 302;
  root.querySelectorAll<HTMLElement>("[data-hd-card]").forEach((el) => {
    const { cardStyle } = getReelCardStyle(Number(el.getAttribute("data-hd-card") ?? "0"), floatIndex, isMobile, mobileH);
    Object.assign(el.style, { transform: cardStyle.transform, opacity: String(cardStyle.opacity), zIndex: String(cardStyle.zIndex) });
  });
  if (isMobile) return;
  root.querySelectorAll<HTMLElement>("[data-hd-copy]").forEach((el) => {
    const s = getSideCopyStyle(Number(el.getAttribute("data-hd-copy") ?? "0"), floatIndex);
    Object.assign(el.style, { opacity: String(s.opacity), transform: s.transform, pointerEvents: s.pointerEvents });
  });
}
