"use client";
import type { ContactInfo, NavCategoryItem, NavData, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import { TopBar } from "../top-bar";
import { Logo } from "../components/logo";
import { CtaButton } from "../components/cta-button";
import { AnimatedMenuIcon } from "../components/animated-menu-icon";
import { NavMobileDrilldown } from "./nav-mobile-drilldown";
import { NavMobileNavList } from "./nav-mobile-nav-list";
import styles from "../styles/nav-drawer.module.css";

export interface NavMobileDrawerProps {
  navData: NavData;
  contactInfo: ContactInfo;
  theme: NavTheme;
  isOpen: boolean;
  isCategoryExpanded: boolean;
  selectedCategory: NavCategoryItem | null;
  onToggleCategories: () => void;
  onSelectCategory: (cat: NavCategoryItem | null) => void;
  onCloseMenu: () => void;
  onOpenEnquiry?: () => void;
}

export function NavMobileDrawer({ navData, contactInfo, theme, isOpen, isCategoryExpanded, selectedCategory, onToggleCategories, onSelectCategory, onCloseMenu, onOpenEnquiry }: Readonly<NavMobileDrawerProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  return (
    <div role="dialog" aria-modal={isOpen} aria-hidden={!isOpen} inert={!isOpen} className={`fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain ${themeStyles.mobileDrawerBg} ${styles.mobileDrawer} ${isOpen ? styles.mobileDrawerOpen : ""}`}>
      <TopBar contactInfo={contactInfo} />
      <div className="flex w-full flex-col gap-8 px-6 pb-12 pt-6">
        <div className="flex w-full items-center justify-between">
          <Logo logo={navData.logo} theme={theme} onClick={onCloseMenu} />
          <div className="flex items-center gap-3">
            <CtaButton cta={navData.cta} theme={theme} size="mobile" asButton={Boolean(onOpenEnquiry)} onClick={() => { onCloseMenu(); onOpenEnquiry?.(); }} />
            <button type="button" onClick={onCloseMenu} aria-label={navData.a11y.closeMenu} className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded focus:outline-none ${themeStyles.mobileIconButton}`}>
              <AnimatedMenuIcon isOpen={isOpen} />
            </button>
          </div>
        </div>
        {selectedCategory ? (
          <NavMobileDrilldown category={selectedCategory} learnMoreText={navData.learnMoreText} backLabel={navData.a11y.backToCategories} theme={theme} onBack={() => onSelectCategory(null)} onNavigate={onCloseMenu} />
        ) : (
          <NavMobileNavList navData={navData} theme={theme} isCategoryExpanded={isCategoryExpanded} onToggleCategories={onToggleCategories} onSelectCategory={onSelectCategory} onCloseMenu={onCloseMenu} />
        )}
      </div>
    </div>
  );
}
