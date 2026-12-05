// Single responsibility: Inline SVG icons for collection-cards (zero hardcoded SVG IDs).

export function CollectionChevronIcon({ direction }: { readonly direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={direction === "left" ? "rotate-180" : undefined}>
      <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CollectionPhotoCountIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3.5" width="9.5" height="9" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.5 3.5V2.8C5.5 2.36 5.86 2 6.3 2H13.2C13.64 2 14 2.36 14 2.8V9.7C14 10.14 13.64 10.5 13.2 10.5H11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="5.2" cy="6.6" r="1" fill="currentColor" />
      <path d="M2.6 10.8L5.3 8.4L7.4 10.2L9.2 8.8L11.2 10.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
