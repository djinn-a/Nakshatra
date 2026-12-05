"use client";
import { useCallback, useState } from "react";
import type { NavData, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import { Logo } from "../components/logo";
import { NavLinks } from "../components/nav-links";
import { CtaButton } from "../components/cta-button";
import { CategoryMegaMenu } from "../components/category-mega-menu";
import { useScrollLock } from "./use-scroll-lock";

export interface NavDesktopLayoutProps {
  navData: NavData;
  theme: NavTheme;
  onOpenEnquiry?: () => void;
}

export function NavDesktopLayout({ navData, theme, onOpenEnquiry }: Readonly<NavDesktopLayoutProps>) {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(navData.categories[0]?.id ?? "");
  const themeStyles = NAV_THEME_VARIANTS[theme];
  const handleOpenMegaMenu = () => setIsMegaMenuOpen(true);
  const handleCloseMegaMenu = useCallback(() => setIsMegaMenuOpen(false), []);

  useScrollLock(isMegaMenuOpen, handleCloseMegaMenu);

  const containerShapeClass = isMegaMenuOpen
    ? "rounded-[40px] px-6 lg:px-8 pt-3 pb-8"
    : "rounded-[40px] px-6 lg:px-8 py-3";

  return (
    <nav
      onMouseLeave={handleCloseMegaMenu}
      className={`mx-auto hidden w-full max-w-7xl flex-col items-center justify-center gap-8 border transition-colors duration-300 lg:flex ${themeStyles.navContainer} ${containerShapeClass}`}
    >
      <div className="flex w-full items-center justify-between gap-4">
        <Logo logo={navData.logo} theme={theme} onClick={handleCloseMegaMenu} />
        <div className="flex items-center justify-end gap-5 lg:gap-8">
          <NavLinks items={navData.items} theme={theme} isMegaMenuOpen={isMegaMenuOpen} onOpenMegaMenu={handleOpenMegaMenu} onNavigate={handleCloseMegaMenu} />
          <CtaButton cta={navData.cta} theme={theme} size="desktop" asButton={Boolean(onOpenEnquiry)} onClick={() => { handleCloseMegaMenu(); onOpenEnquiry?.(); }} />
        </div>
      </div>
      {isMegaMenuOpen && (
        <CategoryMegaMenu heading={navData.categorySidebarHeading} headingHref={navData.categorySidebarHref} learnMoreText={navData.learnMoreText} categories={navData.categories} activeCategoryId={activeCategoryId} theme={theme} onSelectCategory={setActiveCategoryId} onNavigate={handleCloseMegaMenu} />
      )}
    </nav>
  );
}
