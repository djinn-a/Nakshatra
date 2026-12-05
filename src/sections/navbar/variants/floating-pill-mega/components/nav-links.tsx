"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { NavItem, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";

export interface NavLinksProps {
  items: NavItem[];
  theme: NavTheme;
  isMegaMenuOpen: boolean;
  onOpenMegaMenu: () => void;
  onNavigate: () => void;
}

export function NavLinks({ items, theme, isMegaMenuOpen, onOpenMegaMenu, onNavigate }: Readonly<NavLinksProps>) {
  const pathname = usePathname();
  const themeStyles = NAV_THEME_VARIANTS[theme];

  const isItemActive = (item: NavItem): boolean => {
    if (item.hasMegaMenu) return isMegaMenuOpen || pathname === item.href || pathname.startsWith("/category");
    if (item.href === "/") return pathname === "/" && !isMegaMenuOpen;
    return pathname === item.href;
  };

  return (
    <div className="hidden items-center justify-start gap-4 md:flex lg:gap-6">
      {items.map((item) => {
        const colorClass = isItemActive(item) ? themeStyles.desktopLinkActive : themeStyles.desktopLinkIdle;
        if (item.hasMegaMenu) {
          return (
            <div key={item.id} onMouseEnter={onOpenMegaMenu} className="flex items-center">
              <Link href={item.href} onFocus={onOpenMegaMenu} onClick={onNavigate} aria-expanded={isMegaMenuOpen} className={`inline-flex items-center gap-1 text-base font-bold uppercase leading-6 transition-colors ${colorClass}`}>
                <span>{item.label}</span>
                <ChevronDown className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          );
        }
        return (
          <Link key={item.id} href={item.href} onMouseEnter={onNavigate} onFocus={onNavigate} onClick={onNavigate} className={`whitespace-nowrap text-base font-bold uppercase leading-6 transition-colors ${colorClass}`}>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
