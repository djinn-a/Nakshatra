// Single responsibility: Minimalist architectural silhouette SVG icons bound to theme-adaptive ink.

import type { AmenityIconId } from "../../../schema";

export function AmenityFeatureIcon({ iconId }: Readonly<{ iconId: AmenityIconId }>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="h-9 w-9 shrink-0 text-[var(--ea-ink)] transition-colors duration-300 lg:h-11 lg:w-11">
      {iconId === "gate" && (
        <path fill="currentColor" d="M4 34h8V17l8-6 8 6v17h8v-3h-3V11H23v5h-6v-5H7v20H4v3Zm13-11h6v11h-6V23Zm11-7h2v4h-2v-4Zm0 6h2v4h-2v-4Z" />
      )}
      {iconId === "shield" && (
        <path fill="currentColor" d="M20 4 7 9.5v10.2C7 28.1 12.5 34.8 20 37c7.5-2.2 13-8.9 13-17.3V9.5L20 4Zm0 4.4 9 3.8v7.5c0 6.2-3.9 11.4-9 13.3v-24.6Z" />
      )}
      {iconId === "park" && (
        <path fill="currentColor" d="M15 7c-5 0-9 4.2-9 9.4 0 4.3 2.8 8 6.8 9v6.6H8v3h24v-3h-6.8v-4.2c4.4-.8 7.8-4.7 7.8-9.3 0-5.2-4.2-9.5-9.4-9.5-1.4 0-2.7.3-3.9.9A8.9 8.9 0 0 0 15 7Zm1.2 18.5c1.3-.3 2.5-.8 3.5-1.6.9 1.6 2.4 2.8 4.1 3.4v4.7h-7.6v-6.5Z" />
      )}
      {iconId === "play" && (
        <path fill="currentColor" d="M6 10h28v3h-3v21h-3V13H12v21H9V13H6v-3Zm9 3h2v12h3v3h-8v-3h3V13Zm9 0h2v12h3v3h-8v-3h3V13Z" />
      )}
      {iconId === "light" && (
        <path fill="currentColor" d="M18 6h11l3 7h-9v21h4v3H13v-3h6V10h-1V6Zm5.5 9h6l-1.5 4h-3L23.5 15Z" />
      )}
      {iconId === "temple" && (
        <path fill="currentColor" d="M20 4l3 5h3l2 6h3v4h-2v12h4v3H7v-3h4V19H9v-4h3l2-6h3l3-5Zm-5 15v12h3v-8h4v8h3V19H15Z" />
      )}
    </svg>
  );
}
