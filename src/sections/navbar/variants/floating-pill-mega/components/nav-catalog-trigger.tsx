"use client";
import type { ReactNode } from "react";
import Link from "next/link";

export interface NavCatalogTriggerProps {
  href: string;
  onCardClick?: () => void;
  onNavigate?: () => void;
  className: string;
  children: ReactNode;
}

export function NavCatalogTrigger({ href, onCardClick, onNavigate, className, children }: Readonly<NavCatalogTriggerProps>) {
  if (onCardClick) {
    return (
      <button type="button" onClick={onCardClick} className={`cursor-pointer focus:outline-none ${className}`}>
        {children}
      </button>
    );
  }
  return <Link href={href} onClick={onNavigate} className={className}>{children}</Link>;
}
