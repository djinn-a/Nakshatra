// Single responsibility: Resolve single-card horizontal scroll step distance for carousels.
export function resolveCardStepPx(container: HTMLElement): number {
  let current: HTMLElement = container;

  while (current.children.length > 0) {
    const visible = Array.from(current.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.offsetWidth > 0,
    );
    if (visible.length >= 2) {
      const step = visible[1].offsetLeft - visible[0].offsetLeft;
      if (step > 0) return step;
      break;
    }
    if (visible.length === 1) current = visible[0];
    else break;
  }

  return container.clientWidth;
}
