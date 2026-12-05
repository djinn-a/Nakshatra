"use client";

import { useId } from "react";
import "./styles/logo-motion.css";

interface NakshatraLogoProps {
  readonly size?: number;
}

export function NakshatraLogo({ size = 32 }: NakshatraLogoProps) {
  const uid = useId().replace(/:/g, "");
  const strokeId = `nk-stroke-${uid}`;
  const glowId = `nk-glow-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="home-logo-mark shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={strokeId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DDD6FE" />
          <stop offset="50%" stopColor="#9D7BFF" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8B5CFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="22" fill={`url(#${glowId})`} className="nk-ambient-glow" />
      <g className="nk-orbit-ring">
        <path d="M32 10A22 22 0 1 1 16.5 47.5" stroke={`url(#${strokeId})`} strokeWidth="1.2" opacity="0.8" />
        <path d="M44 16A20 20 0 0 1 26 51.5" stroke={`url(#${strokeId})`} strokeWidth="0.8" strokeDasharray="1.5 3" opacity="0.6" />
        <ellipse cx="32" cy="32" rx="25" ry="9.5" transform="rotate(-46 32 32)" stroke={`url(#${strokeId})`} strokeWidth="1.15" opacity="0.85" />
        <circle cx="48.5" cy="14" r="1.6" fill="#FFFFFF" className="nk-sparkle-a" />
        <circle cx="15.5" cy="49.5" r="1.4" fill="#E9D5FF" className="nk-sparkle-b" />
        <circle cx="45" cy="44" r="0.9" fill="#DDD6FE" />
        <circle cx="38" cy="49" r="0.8" fill="#C4B5FD" />
      </g>
      <g className="nk-star-body">
        <path d="M32 4 36.2 27.8 60 32 36.2 36.2 32 60 27.8 36.2 4 32 27.8 27.8Z" stroke={`url(#${strokeId})`} strokeWidth="1.35" fill="#130E24" fillOpacity="0.65" strokeLinejoin="round" />
        <path d="M46 18 35.5 29.5 46 46 32 35.5 18 46 28.5 32 18 18 32 28.5Z" stroke={`url(#${strokeId})`} strokeWidth="1.15" strokeLinejoin="round" opacity="0.9" />
        <path d="M32 10v44M10 32h44M20 20l24 24M44 20 20 44" stroke="#E9D5FF" strokeWidth="0.7" opacity="0.6" />
      </g>
      <circle cx="32" cy="32" r="2.6" fill="#FFFFFF" className="nk-star-core" />
    </svg>
  );
}
