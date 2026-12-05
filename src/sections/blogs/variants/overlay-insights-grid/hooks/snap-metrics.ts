const EDGE_PX = 2;

export function childLeft(scroller: HTMLElement, child: HTMLElement): number {
  return child.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
}

export function maxLeft(scroller: HTMLElement): number {
  return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
}

export function getSnapMetrics(scroller: HTMLElement, itemCount: number) {
  const limit = Math.min(itemCount, scroller.children.length);
  const maxL = maxLeft(scroller);
  const hasOverflow = maxL > EDGE_PX;
  let maxIdx = 0;
  if (limit > 0 && hasOverflow) {
    for (let i = 0; i < limit; i += 1) {
      if (childLeft(scroller, scroller.children[i] as HTMLElement) <= maxL + EDGE_PX) maxIdx = i;
      else break;
    }
    const aligned = childLeft(scroller, scroller.children[maxIdx] as HTMLElement);
    if (maxIdx < limit - 1 && aligned < maxL - EDGE_PX) maxIdx += 1;
  }
  let closest = 0;
  if (maxIdx > 0 && scroller.scrollLeft >= maxL - EDGE_PX) {
    closest = maxIdx;
  } else {
    let best = Number.POSITIVE_INFINITY;
    for (let i = 0; i < Math.min(limit, maxIdx + 1); i += 1) {
      const target = Math.min(childLeft(scroller, scroller.children[i] as HTMLElement), maxL);
      const dist = Math.abs(target - scroller.scrollLeft);
      if (dist < best) { best = dist; closest = i; }
    }
  }
  return {
    hasOverflow,
    maxIdx,
    pageCount: maxIdx + 1,
    closest,
    canScrollPrev: hasOverflow && scroller.scrollLeft > EDGE_PX,
    canScrollNext: hasOverflow && scroller.scrollLeft < maxL - EDGE_PX,
  };
}
