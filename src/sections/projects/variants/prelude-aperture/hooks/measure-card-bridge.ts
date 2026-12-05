// Single responsibility: Computes match-cut CSS custom properties between an outgoing card and the aperture.

function setVar(el: HTMLElement, k: string, v: string) {
  if (el.style.getPropertyValue(k) !== v) el.style.setProperty(k, v);
}

export function measureCardBridge(
  root: HTMLElement,
  prevSlot: HTMLElement,
  img: HTMLImageElement,
  track: HTMLElement | null,
  ap: HTMLElement | null,
): void {
  const card = img.parentElement;
  if (!track || !card || card.offsetHeight <= 0) return;
  const vh = window.innerHeight;
  const vw = document.documentElement.clientWidth;
  const t = track.getBoundingClientRect();
  setVar(root, "--ap-ratio", (card.offsetWidth / card.offsetHeight).toFixed(4));
  if (ap && t.top <= vh + 100 && t.top >= -vh) {
    const c = card.getBoundingClientRect();
    const apH = ap.offsetHeight;
    const apW = apH * (c.width / c.height);
    setVar(root, "--m-dx", `${(c.left + c.width / 2 - vw / 2).toFixed(1)}px`);
    setVar(root, "--m-dy", `${(c.top + c.height / 2 - (t.top + ap.offsetTop + apH / 2)).toFixed(1)}px`);
    setVar(root, "--m-k", (c.width / apW).toFixed(4));
    root.dataset.bridgeActive = "true";
    prevSlot.dataset.bridgeLinked = "true";
  }
}
