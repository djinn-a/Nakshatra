export function resolveCardStepPx(container: HTMLElement): number {
  let current: HTMLElement = container;

  while (current.children.length > 0) {
    const visibleChildren = Array.from(current.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.offsetWidth > 0,
    );

    if (visibleChildren.length >= 2) {
      const step = visibleChildren[1].offsetLeft - visibleChildren[0].offsetLeft;
      if (step > 0) return step;
      break;
    }

    if (visibleChildren.length === 1) {
      current = visibleChildren[0];
    } else {
      break;
    }
  }

  return container.clientWidth;
}
