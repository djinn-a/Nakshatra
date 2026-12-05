"use client";
import Link from "next/link";
import type { LearnMoreVariant } from "../nav.variants";

const VARIANT_CLASSES: Record<LearnMoreVariant, string> = {
  primary: "text-[#004AAD] transition-opacity duration-200 hover:opacity-85",
  white: "text-white transition-opacity duration-200 hover:opacity-85",
  muted: "text-[#5E676D] transition-opacity duration-200 hover:opacity-85",
};

export interface LearnMoreLinkProps {
  href: string;
  text?: string;
  size?: "desktop" | "mobile";
  variant?: LearnMoreVariant;
  onClick?: () => void;
}

export function LearnMoreLink({ href, text = "Learn More", size = "desktop", variant = "primary", onClick }: Readonly<LearnMoreLinkProps>) {
  const sizeClass = size === "desktop" ? "gap-2 text-sm font-semibold leading-5" : "gap-2 text-[10px] font-semibold leading-[14px]";
  const iconSizeClass = size === "desktop" ? "h-5 w-5" : "h-4 w-4";

  return (
    <Link href={href} onClick={onClick} className={`group inline-flex items-center ${VARIANT_CLASSES[variant]} ${sizeClass}`}>
      <span>{text}</span>
      <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${iconSizeClass} shrink-0 transition-transform duration-200 group-hover:translate-x-1`} aria-hidden="true">
        <path d="M5 15H25M16.25 23.75L25 15L16.25 6.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
