// Single responsibility: Compute horizontal card step distance for snap carousel scrolling.
export function resolveCardStepPx(container: HTMLElement): number {
  let current: HTMLElement = container;
  while (current.children.length > 0) {
    const visible = Array.from(current.children).filter(
      (c): c is HTMLElement => c instanceof HTMLElement && c.offsetWidth > 0,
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
