"use client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavCategoryItem, NavData, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import { NavCatalogCard } from "../components/nav-catalog-card";
import styles from "../styles/nav-drawer.module.css";

export interface NavMobileNavListProps {
  navData: NavData; theme: NavTheme; isCategoryExpanded: boolean;
  onToggleCategories: () => void; onSelectCategory: (cat: NavCategoryItem) => void; onCloseMenu: () => void;
}

export function NavMobileNavList({ navData, theme, isCategoryExpanded, onToggleCategories, onSelectCategory, onCloseMenu }: Readonly<NavMobileNavListProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  return (
    <div className="flex w-full flex-col items-start justify-start gap-4">
      {navData.items.map((item, index) => {
        const borderClass = index === navData.items.length - 1 ? "pb-3" : `pb-3 border-b ${themeStyles.mobileItemBorder}`;
        if (!item.hasMegaMenu) {
          return (
            <div key={item.id} className={`flex w-full items-center justify-between ${borderClass} ${styles.mobileNavItem}`}>
              <Link href={item.href} onClick={onCloseMenu} className={`w-full text-xl font-semibold leading-7 ${themeStyles.mobileItemText}`}>{item.mobileLabel}</Link>
            </div>
          );
        }
        return (
          <div key={item.id} className={`flex w-full flex-col items-start justify-start ${borderClass} ${styles.mobileNavItem}`}>
            <div className={`flex w-full items-center justify-between text-xl font-semibold leading-7 ${themeStyles.mobileItemText}`}>
              <Link href={item.href} onClick={onCloseMenu} className="focus:outline-none">{item.mobileLabel}</Link>
              <button type="button" onClick={onToggleCategories} aria-expanded={isCategoryExpanded} aria-label={item.mobileLabel} className="flex cursor-pointer items-center justify-center p-1 focus:outline-none">
                <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isCategoryExpanded ? "rotate-180" : "rotate-0"}`} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <div className={`w-full ${styles.categoryAccordion} ${isCategoryExpanded ? styles.categoryAccordionExpanded : ""}`}>
              <div className="overflow-hidden">
                <div className="flex w-full flex-col items-start justify-start gap-4">
                  {navData.categories.map((category) => (
                    <NavCatalogCard key={category.id} title={category.title} description={category.description} imageSrc={category.imageSrc} href={category.href} learnMoreText={navData.learnMoreText} theme={theme} size="mobile" onCardClick={() => onSelectCategory(category)} onNavigate={onCloseMenu} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
