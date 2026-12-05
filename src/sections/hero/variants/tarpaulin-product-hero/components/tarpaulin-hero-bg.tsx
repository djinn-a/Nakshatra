"use client";
// Single responsibility: Theme-adaptive sloped diagonal SVG backdrop with unique useId() gradient.

import { useId } from "react";

interface Props {
  variant: "desktop" | "mobile";
  className?: string;
}

export function TarpaulinHeroBg({ variant, className = "" }: Readonly<Props>) {
  const uid = useId().replace(/:/g, "");
  const gradId = `tph-slope-${variant}-${uid}`;
  const isDesktop = variant === "desktop";

  return (
    <svg
      viewBox={isDesktop ? "0 0 1440 847" : "0 0 390 283"}
      preserveAspectRatio="none"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--tph-slope-top)" />
          <stop offset="52%" stopColor="var(--tph-slope-mid)" />
          <stop offset="100%" stopColor="var(--tph-slope-bottom)" />
        </linearGradient>
      </defs>
      {isDesktop ? (
        <path d="M0 0H1440V847L0 650V0Z" fill={`url(#${gradId})`} />
      ) : (
        <path d="M0 0H390V283L0 226V0Z" fill={`url(#${gradId})`} />
      )}
    </svg>
  );
}
