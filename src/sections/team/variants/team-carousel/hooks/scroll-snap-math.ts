// Single responsibility: Pure DOM geometry helpers for horizontal scroll-snap carousels.
export const SCROLL_EDGE_THRESHOLD_PX = 2;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getChildScrollLeft(scroller: HTMLElement, child: HTMLElement): number {
  return child.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
}

export function getMaxScrollLeft(scroller: HTMLElement): number {
  return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
}

export function getMaxScrollIndex(scroller: HTMLElement, itemCount: number): number {
  const limit = Math.min(itemCount, scroller.children.length);
  const maxScrollLeft = getMaxScrollLeft(scroller);
  if (limit <= 0 || maxScrollLeft <= SCROLL_EDGE_THRESHOLD_PX) return 0;

  let lastAligned = 0;
  for (let i = 0; i < limit; i += 1) {
    const child = scroller.children[i] as HTMLElement;
    if (getChildScrollLeft(scroller, child) <= maxScrollLeft + SCROLL_EDGE_THRESHOLD_PX) lastAligned = i;
    else break;
  }
  const alignedLeft = getChildScrollLeft(scroller, scroller.children[lastAligned] as HTMLElement);
  return lastAligned < limit - 1 && alignedLeft < maxScrollLeft - SCROLL_EDGE_THRESHOLD_PX ? lastAligned + 1 : lastAligned;
}

export function getClosestIndex(scroller: HTMLElement, itemCount: number, maxScrollIndex: number): number {
  const limit = Math.min(itemCount, scroller.children.length);
  if (limit <= 0) return 0;
  const maxScrollLeft = getMaxScrollLeft(scroller);
  if (maxScrollIndex > 0 && scroller.scrollLeft >= maxScrollLeft - SCROLL_EDGE_THRESHOLD_PX) return maxScrollIndex;

  let closest = 0;
  let minDist = Number.POSITIVE_INFINITY;
  for (let i = 0; i < Math.min(limit, maxScrollIndex + 1); i += 1) {
    const targetLeft = Math.min(getChildScrollLeft(scroller, scroller.children[i] as HTMLElement), maxScrollLeft);
    const dist = Math.abs(targetLeft - scroller.scrollLeft - 1);
    if (dist < minDist) { minDist = dist; closest = i; }
  }
  return closest;
}
