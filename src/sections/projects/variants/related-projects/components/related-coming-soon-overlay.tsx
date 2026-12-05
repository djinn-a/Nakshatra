"use client";
// Single responsibility: Frosted-glass "Coming SOON" teaser overlay with useId()-safe inline SVG emblem.

import { useId } from "react";

interface RelatedComingSoonOverlayProps {
  readonly label: string;
}

export function RelatedComingSoonOverlay({ label }: RelatedComingSoonOverlayProps) {
  const gradId = useId();

  return (
    <div className="absolute inset-0 z-20 rounded-[8px] bg-[#1E1E1E]/20 backdrop-blur-[20px] select-none sm:rounded-[16px]">
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 180 64"
          className="h-auto w-[min(56%,210px)]"
          fill="none"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="180" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E7E2D4" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <path d="M90 6L108 24L90 42L72 24L90 6Z" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <path d="M90 14L100 24L90 34L80 24L90 14Z" fill={`url(#${gradId})`} fillOpacity="0.3" />
          <path d="M22 24H62M118 24H158" stroke={`url(#${gradId})`} strokeWidth="1" strokeOpacity="0.6" />
          <text x="90" y="58" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.9" fontSize="9" letterSpacing="4.5" fontFamily="var(--font-dm-sans), sans-serif">
            {label.toUpperCase()}
          </text>
        </svg>

        <div className="relative mt-2 flex w-full items-center justify-center">
          <span className="font-(family-name:--font-playfair) text-[clamp(4.5rem,22vw,10.5rem)] leading-none font-semibold text-white/40">
            SOON
          </span>
          <span className="absolute font-(family-name:--font-playfair) text-[clamp(2.25rem,11vw,4.5rem)] leading-none font-normal text-white italic">
            Coming
          </span>
        </div>
      </div>
    </div>
  );
}
