// Single responsibility: Computes single-step horizontal scroll distance between adjacent carousel slides.

export function resolveCardStepPx(container: HTMLElement): number {
  let cur: HTMLElement = container;
  while (cur.children.length > 0) {
    const kids = Array.from(cur.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el.offsetWidth > 0,
    );
    if (kids.length >= 2) {
      const step = kids[1].offsetLeft - kids[0].offsetLeft;
      if (step > 0) return step;
      break;
    }
    if (kids.length === 1) cur = kids[0];
    else break;
  }
  return container.clientWidth;
}
