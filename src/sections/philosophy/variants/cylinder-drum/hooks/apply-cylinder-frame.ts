// Single responsibility: Applies 3D barrel cylinder and image drum transforms to DOM refs for a single frame.

import { computeCylinderImageStyle } from "../constants/cylinder-image-math";
import { computeCylinderItemStyle } from "../constants/cylinder-item-math";
import { mapContainToCylinderProgress } from "../constants/cylinder-progress";

export interface CylinderFrameRefs {
  readonly itemRefs: (HTMLDivElement | null)[];
  readonly lineRefs: (HTMLSpanElement | null)[];
  readonly pillRefs: (HTMLDivElement | null)[];
  readonly spineProgress: HTMLDivElement | null;
  readonly spineNodeRefs: (HTMLSpanElement | null)[];
  readonly imageRefs: readonly HTMLDivElement[];
}

export function applyCylinderFrame(
  track: HTMLElement,
  itemCount: number,
  refs: CylinderFrameRefs,
  isMobile: boolean,
  staticPreview: boolean,
) {
  const rect = track.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  const containP = staticPreview ? 0.14 : Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - vh)));
  const activeP = staticPreview
    ? 0
    : isMobile
      ? containP * Math.max(0, itemCount - 1)
      : mapContainToCylinderProgress(containP, Math.max(0, Math.min(1, 1 - rect.top / (vh * 0.85))));
  track.style.setProperty("--phil-active-p", activeP.toFixed(3));
  track.style.setProperty("--phil-contain-p", containP.toFixed(3));
  if (refs.spineProgress) {
    refs.spineProgress.style.transform = `scaleY(${Math.max(0.08, Math.min(1, (activeP + 0.25) / Math.max(1, itemCount - 0.75))).toFixed(3)})`;
  }
  for (let i = 0; i < itemCount; i++) {
    const el = refs.itemRefs[i];
    if (!el) continue;
    const s = computeCylinderItemStyle(i, activeP, containP, i === itemCount - 1, isMobile, isMobile ? 0.4 : 1);
    Object.assign(el.style, { transform: s.transform, opacity: s.opacity, filter: s.filter, zIndex: s.zIndex, pointerEvents: Number(s.opacity) < 0.2 ? "none" : "auto" });
    el.setAttribute("data-active", s.activeStrength > 0.65 ? "true" : "false");
    if (refs.lineRefs[i]) refs.lineRefs[i]!.style.transform = `scaleY(${s.lineScaleY})`;
    if (refs.pillRefs[i]) {
      refs.pillRefs[i]!.style.opacity = (0.35 + s.activeStrength * 0.65).toFixed(2);
      refs.pillRefs[i]!.style.transform = `translate3d(${(1 - s.activeStrength) * -6}px, 0, 0)`;
    }
    refs.spineNodeRefs[i]?.setAttribute("data-active", s.activeStrength > 0.55 ? "true" : "false");
  }
  refs.imageRefs.forEach((imgWrap, index) => Object.assign(imgWrap.style, computeCylinderImageStyle(index, activeP, isMobile ? 0.4 : 1)));
}
