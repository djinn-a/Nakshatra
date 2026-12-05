"use client";
import { useCallback, useState } from "react";
import type { ContactInfo, NavCategoryItem, NavData, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import { Logo } from "../components/logo";
import { CtaButton } from "../components/cta-button";
import { AnimatedMenuIcon } from "../components/animated-menu-icon";
import { NavMobileDrawer } from "./nav-mobile-drawer";
import { useScrollLock } from "./use-scroll-lock";

const DESKTOP_BREAKPOINT_PX = 1024;

export interface NavMobileLayoutProps {
  navData: NavData;
  contactInfo: ContactInfo;
  theme: NavTheme;
  onOpenEnquiry?: () => void;
}

export function NavMobileLayout({ navData, contactInfo, theme, onOpenEnquiry }: Readonly<NavMobileLayoutProps>) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoryExpanded, setIsCategoryExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<NavCategoryItem | null>(null);
  const themeStyles = NAV_THEME_VARIANTS[theme];

  const handleCloseMenu = useCallback(() => {
    setIsOpen(false);
    setIsCategoryExpanded(false);
    setSelectedCategory(null);
  }, []);

  useScrollLock(isOpen, handleCloseMenu, DESKTOP_BREAKPOINT_PX);

  return (
    <nav className={`mx-auto flex w-full items-center justify-between gap-2 rounded-[32px] border px-3 py-2 transition-colors duration-300 sm:gap-4 sm:px-4 lg:hidden ${themeStyles.navContainer}`}>
      <Logo logo={navData.logo} theme={theme} onClick={handleCloseMenu} className="min-w-0 max-w-[140px] sm:max-w-[250px]" />
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <CtaButton cta={navData.cta} theme={theme} size="mobile" asButton={Boolean(onOpenEnquiry)} onClick={() => { handleCloseMenu(); onOpenEnquiry?.(); }} />
        <button type="button" onClick={() => (isOpen ? handleCloseMenu() : setIsOpen(true))} aria-label={isOpen ? navData.a11y.closeMenu : navData.a11y.openMenu} aria-expanded={isOpen} className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded focus:outline-none ${themeStyles.mobileIconButton}`}>
          <AnimatedMenuIcon isOpen={isOpen} />
        </button>
      </div>
      <NavMobileDrawer navData={navData} contactInfo={contactInfo} theme={theme} isOpen={isOpen} isCategoryExpanded={isCategoryExpanded} selectedCategory={selectedCategory} onToggleCategories={() => setIsCategoryExpanded((prev) => !prev)} onSelectCategory={setSelectedCategory} onCloseMenu={handleCloseMenu} onOpenEnquiry={onOpenEnquiry} />
    </nav>
  );
}
