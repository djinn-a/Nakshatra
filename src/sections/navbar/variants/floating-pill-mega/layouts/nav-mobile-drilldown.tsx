"use client";
import { ArrowLeft } from "lucide-react";
import type { NavCategoryItem, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import { NavCatalogCard } from "../components/nav-catalog-card";
import styles from "../styles/nav-drawer.module.css";

export interface NavMobileDrilldownProps {
  category: NavCategoryItem;
  learnMoreText: string;
  backLabel: string;
  theme: NavTheme;
  onBack: () => void;
  onNavigate: () => void;
}

export function NavMobileDrilldown({ category, learnMoreText, backLabel, theme, onBack, onNavigate }: Readonly<NavMobileDrilldownProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  return (
    <div className={`flex w-full flex-col items-start justify-start gap-4 pb-3 ${styles.drillDownEnter}`}>
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className={`inline-flex cursor-pointer items-center justify-start gap-4 text-xl font-semibold leading-7 focus:outline-none ${themeStyles.mobileItemText}`}
      >
        <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
        <span>{category.title}</span>
      </button>
      <div className="flex w-full flex-col items-start justify-start gap-4">
        {category.products.map((product) => (
          <NavCatalogCard key={product.id} title={product.title} description={product.description} imageSrc={product.imageSrc} href={product.learnMoreHref} learnMoreText={learnMoreText} theme={theme} size="mobile" onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}
