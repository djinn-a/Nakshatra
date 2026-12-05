// Single responsibility: Inline SVG icons for editorial-spotlight (zero hardcoded SVG IDs).

export function SpotlightChevronIcon({ direction }: { readonly direction: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={direction === "left" ? "rotate-180" : undefined}>
      <path d="M6.75 4L11.75 9L6.75 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SpotlightExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M9.5 2.5H13.5V6.5M6.5 13.5H2.5V9.5M13.2 2.8L9 7M2.8 13.2L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
