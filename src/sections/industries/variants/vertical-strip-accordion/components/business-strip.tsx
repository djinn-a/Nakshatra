"use client";
import { ArrowRightCircle } from "lucide-react";
import type { StripBusinessItem } from "../data";
import strip from "../styles/strip.module.css";
import mobile from "../styles/mobile.module.css";

interface BusinessStripProps {
  item: StripBusinessItem;
  isActive: boolean;
  panelId: string;
  onSelect: () => void;
}

export function BusinessStrip({ item, isActive, panelId, onSelect }: BusinessStripProps) {
  return (
    <button
      type="button"
      className={`${strip.strip} ${mobile.strip}`}
      aria-expanded={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? -1 : 0}
      onClick={onSelect}
      onFocus={onSelect}
    >
      <img src={item.image} alt="" className={strip.stripImg} />
      <span className={strip.stripShade} aria-hidden="true" />
      <span className={`${strip.stripName} ${mobile.stripName}`}>{item.name}</span>
      <ArrowRightCircle className={`${strip.stripArrow} ${mobile.stripArrow}`} aria-hidden="true" />
    </button>
  );
}
