"use client";
import type { ContactInfo, NavData } from "./types";
import styles from "./styles/nav-core.module.css";
import { TopBar } from "./top-bar";
import { Nav } from "./nav";

export interface HeaderProps {
  navData: NavData;
  contactInfo: ContactInfo;
  onOpenEnquiry?: () => void;
}

export function Header({ navData, contactInfo, onOpenEnquiry }: Readonly<HeaderProps>) {
  return (
    <header className={`${styles.headerRoot} left-0 top-0 z-40 flex w-full flex-col`}>
      <TopBar contactInfo={contactInfo} />
      <Nav navData={navData} contactInfo={contactInfo} onOpenEnquiry={onOpenEnquiry} />
    </header>
  );
}
