"use client";
import type { ContactInfo, NavData } from "./types";
import { NavDesktopLayout } from "./layouts/nav-desktop-layout";
import { NavMobileLayout } from "./layouts/nav-mobile-layout";
import { useNavScroll } from "./use-nav-scroll";

export interface NavProps {
  navData: NavData;
  contactInfo: ContactInfo;
  onOpenEnquiry?: () => void;
}

export function Nav({ navData, contactInfo, onOpenEnquiry }: Readonly<NavProps>) {
  const { pathname, isPinned, theme } = useNavScroll();

  return (
    <div
      className={`w-full px-4 pb-3 pt-[18px] transition-all duration-200 md:px-6 md:pt-3 lg:px-12 lg:pt-5 ${
        isPinned ? "fixed left-0 right-0 top-0 z-50" : "relative z-50"
      }`}
    >
      <NavDesktopLayout key={`desktop-${pathname}`} navData={navData} theme={theme} onOpenEnquiry={onOpenEnquiry} />
      <NavMobileLayout key={`mobile-${pathname}`} navData={navData} contactInfo={contactInfo} theme={theme} onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
