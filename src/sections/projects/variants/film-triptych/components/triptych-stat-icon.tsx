// Single responsibility: Gold stroke SVG icons for the Film Triptych bottom stats bar (zero SVG IDs).

import type { TriptychStatIconId } from "../constants/triptych.types";

export function TriptychStatIcon({ iconId }: Readonly<{ iconId: TriptychStatIconId }>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="size-4 shrink-0 text-[#D8A44C] sm:size-8 lg:size-9">
      {iconId === "rupee" && (
        <>
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="1.6" />
          <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M13.5 12h9M13.5 16h9M18.5 12a4 4 0 0 1 0 8H13.5l6.5 5.5" />
        </>
      )}
      {iconId === "pin" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M18 32s10-8.4 10-16.5A10 10 0 0 0 8 15.5C8 23.6 18 32 18 32Zm0-12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z" />
      )}
      {iconId === "plot" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M6 8h24v20H6V8Zm-2 0h2m24 0h2M4 28h2m24 0h2M6 6v2m24-2v2M6 28v2m24-2v2M10 32h16" />
      )}
      {iconId === "growth" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M6 19l7-6 5 3 11-9m0 0h-6m6 0v6M8 30v-6h3v6H8Zm6 0v-9h3v9h-3Zm6 0v-7h3v7h-3Zm6 0V16h3v14h-3Z" />
      )}
      {iconId === "road" && (
        <path fill="currentColor" d="M12.5 6 6 30h6.8l2.8-24h-3.1Zm11 0-3.1 0 2.8 24H30L23.5 6ZM17.2 7h1.6v4h-1.6V7Zm0 7.5h1.6v4.5h-1.6v-4.5Zm0 8h1.6V28h-1.6v-5.5Z" />
      )}
      {iconId === "villa" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M5 17 18 6l13 11M8 15v15h20V15M14 30v-9h8v9" />
      )}
      {iconId === "pool" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M5 21c3-2.5 6-2.5 9 0s6 2.5 9 0 6-2.5 8 0M5 27c3-2.5 6-2.5 9 0s6 2.5 9 0 6-2.5 8 0M13 15V8a3 3 0 0 1 6 0M21 15V8a3 3 0 0 1 6 0" />
      )}
      {iconId === "turnkey" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M14 22a7 7 0 1 1 4.9-12L31 22l-3 3-3-3-2.5 2.5-3-3-2.6 2.6A7 7 0 0 1 14 22Zm-2-8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
      )}
      {iconId === "river" && (
        <path stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M5 20 14 8l7 9 4-5 6 8H5Zm0 6c3.5-2 7-2 10.5 0s7 2 10.5 0 6-2 6 0" />
      )}
    </svg>
  );
}
