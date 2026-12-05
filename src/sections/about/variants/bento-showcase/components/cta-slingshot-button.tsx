"use client";
// Single responsibility: Signature Slingshot Launch CTA link button with modular CSS & SMIL droplet tail.

import type { ReactNode } from "react";
import Link from "next/link";
import { useSlingshotCta } from "../hooks/use-slingshot-cta";
import baseStyles from "../styles/bento-cta-base.module.css";
import labelStyles from "../styles/slingshot-label.module.css";
import { SlingshotIcon } from "./slingshot-icon";

export interface CtaSlingshotButtonProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
}

export function CtaSlingshotButton({ href, children, className = "" }: CtaSlingshotButtonProps) {
  const { containerRef, labelRef, iconRef, animateRef, pathRef, isActive, handleClick } = useSlingshotCta(href);

  return (
    <Link
      ref={containerRef}
      href={href}
      onClick={handleClick}
      className={`inline-flex max-w-full shrink-0 items-center justify-between gap-2 rounded-br-3xl rounded-tl-3xl rounded-bl-none rounded-tr-none bg-[linear-gradient(0deg,rgba(0,0,0,0.20)_0%,rgba(0,0,0,0.20)_100%),linear-gradient(0deg,#004AAD,#004AAD)] px-4 py-1 text-sm font-semibold leading-[22px] text-white md:gap-2.5 md:px-4 md:py-1.5 md:text-xs lg:gap-3 lg:px-6 lg:py-2 lg:text-base lg:leading-6 ${baseStyles.animatedButton} ${baseStyles.ctaButton} ${className}`.trim()}
    >
      <span ref={labelRef} className={`${labelStyles.labelTrack} ${isActive ? labelStyles.labelTrackActive : ""}`.trim()}>
        {children}
      </span>
      <SlingshotIcon iconRef={iconRef} animateRef={animateRef} pathRef={pathRef} isActive={isActive} />
    </Link>
  );
}
