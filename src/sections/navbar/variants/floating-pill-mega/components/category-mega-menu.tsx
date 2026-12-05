"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { NavCategoryItem, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import styles from "../styles/nav-core.module.css";
import { NavCatalogCard } from "./nav-catalog-card";

export interface CategoryMegaMenuProps {
  heading: string;
  headingHref: string;
  learnMoreText: string;
  categories: NavCategoryItem[];
  activeCategoryId: string;
  theme: NavTheme;
  onSelectCategory: (categoryId: string) => void;
  onNavigate: () => void;
}

export function CategoryMegaMenu({ heading, headingHref, learnMoreText, categories, activeCategoryId, theme, onSelectCategory, onNavigate }: Readonly<CategoryMegaMenuProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  const activeCategory = categories.find((cat) => cat.id === activeCategoryId) ?? categories[0];
  if (!activeCategory) return null;

  return (
    <div className={`hidden max-h-[calc(100vh-140px)] w-full items-start justify-between gap-6 overflow-y-auto overscroll-contain pt-2 md:flex lg:gap-10 xl:gap-16 ${styles.megaMenuEnter}`}>
      <div className="flex w-[250px] shrink-0 flex-col items-start justify-start gap-8 rounded-lg p-4">
        <Link href={headingHref} onClick={onNavigate} className={`w-full text-2xl font-semibold leading-8 transition-colors hover:opacity-80 ${themeStyles.megaMenuSidebarHeading}`}>
          {heading}
        </Link>
        <div className="flex w-full flex-col items-start justify-start gap-5">
          {categories.map((category) => {
            const color = category.id === activeCategory.id ? themeStyles.megaMenuCategoryActive : themeStyles.megaMenuCategoryIdle;
            return (
              <Link key={category.id} href={category.href} onMouseEnter={() => onSelectCategory(category.id)} onFocus={() => onSelectCategory(category.id)} onClick={onNavigate} className={`flex w-full items-center justify-between gap-3 text-xl font-semibold leading-7 transition-colors ${color}`}>
                <span>{category.title}</span>
                <ChevronRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-1 gap-x-6 gap-y-6 py-2 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-10 xl:gap-x-16 xl:gap-y-14">
        {activeCategory.products.map((product) => (
          <NavCatalogCard key={product.id} title={product.title} description={product.description} imageSrc={product.imageSrc} href={product.learnMoreHref} learnMoreText={learnMoreText} theme={theme} size="desktop" onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}
