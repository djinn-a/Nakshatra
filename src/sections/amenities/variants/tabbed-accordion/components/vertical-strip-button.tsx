"use client";
// Single responsibility: Desktop vertical collapsed strip trigger with high-contrast scrim & arrow badge.

import { ArrowUpRight } from "lucide-react";
import stripStyles from "../styles/strip-button.module.css";
import type { TabbedAmenityItem } from "../types";

interface Props {
  item: TabbedAmenityItem;
  isExpanded: boolean;
  onSelect: (id: string) => void;
}

export function VerticalStripButton({ item, isExpanded, onSelect }: Readonly<Props>) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-label={item.title}
      aria-expanded={isExpanded}
      className={stripStyles.stripBtn}
    >
      <img
        src={item.imageSrc}
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <span className={stripStyles.stripScrim} aria-hidden="true" />
      <span className={stripStyles.verticalLabel}>{item.shortLabel}</span>
      <span className={stripStyles.arrowBadge} aria-hidden="true">
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </button>
  );
}
