"use client";

// Single responsibility: Renders a single luxury dropdown option row with Playfair index, subtitle, and checkmark.

import type { CSSProperties } from "react";
import type { ContactIntentItem } from "../constants/contact-data";
import styles from "../styles/contact-form.module.css";

interface IntentOptionItemProps {
  readonly id: string;
  readonly item: ContactIntentItem;
  readonly idx: number;
  readonly isSelected: boolean;
  readonly isActive: boolean;
  readonly onHover: () => void;
  readonly onSelect: () => void;
}

export function IntentOptionItem({
  id, item, idx, isSelected, isActive, onHover, onSelect,
}: IntentOptionItemProps) {
  return (
    <li
      id={id} role="option" aria-selected={isSelected}
      style={{ "--opt-delay": `${idx * 30}ms` } as CSSProperties}
      onMouseEnter={onHover} onClick={onSelect}
      className={`${styles.dropdownItem} group flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2 transition-colors duration-150 sm:px-3.5 sm:py-2.5 ${
        isSelected ? "bg-[#1D4734] text-[#F5F2EA]" : isActive ? "bg-[#1D4734]/[0.08] text-[#24251F]" : "text-[#24251F]"
      }`}
    >
      <div className={`flex min-w-0 items-center gap-2.5 transition-transform duration-200 ease-out sm:gap-3 ${isActive && !isSelected ? "translate-x-1" : ""}`}>
        <span className={`font-[family-name:var(--font-playfair)] text-[11px] font-semibold tracking-wider sm:text-xs ${isSelected ? "text-[#E7C27A]" : isActive ? "text-[#CA8522]" : "text-[#8C8577]"}`}>
          {item.index}
        </span>
        <div className="flex min-w-0 flex-col items-start">
          <span className={`truncate font-[family-name:var(--font-dm-sans)] text-xs leading-tight sm:text-sm ${isSelected ? "font-semibold text-[#F5F2EA]" : "font-medium text-[#24251F]"}`}>{item.value}</span>
          <span className={`truncate font-[family-name:var(--font-dm-sans)] text-[10px] leading-tight sm:text-xs ${isSelected ? "text-[#E7C27A]/90" : "text-[#666666]"}`}>{item.subtitle}</span>
        </div>
      </div>
      {isSelected && (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0 text-[#E7C27A]">
          <path d="M4.5 10.5L8.2 14.2L15.5 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </li>
  );
}
