"use client";
// Single responsibility: Desktop accordion card with 80ms mouse hover-intent & WCAG-safe inert layers.

import { type PointerEvent, useEffect, useRef } from "react";
import cardStyles from "../styles/desktop-card.module.css";
import type { TabbedAmenityItem } from "../types";
import { DesktopDetailsPanel } from "./desktop-details-panel";
import { VerticalStripButton } from "./vertical-strip-button";

interface Props {
  item: TabbedAmenityItem;
  isExpanded: boolean;
  onHover: (id: string) => void;
  onSelect: (id: string) => void;
}

export function DesktopAccordionCard({ item, isExpanded, onHover, onSelect }: Readonly<Props>) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearTimer = () => {
    if (timerRef.current !== null) { clearTimeout(timerRef.current); timerRef.current = null; }
  };

  useEffect(() => clearTimer, []);

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    clearTimer();
    if (!isExpanded) timerRef.current = setTimeout(() => onHover(item.id), 80);
  };

  return (
    <div
      role="group" aria-label={item.title} onPointerEnter={handlePointerEnter} onPointerLeave={clearTimer}
      className={`${cardStyles.cardShell} ${isExpanded ? cardStyles.cardExpanded : cardStyles.cardCollapsed}`}
    >
      <div className={`${cardStyles.expandedLayer} ${isExpanded ? cardStyles.expandedVisible : cardStyles.expandedHidden}`} inert={!isExpanded}>
        <DesktopDetailsPanel item={item} isExpanded={isExpanded} />
      </div>
      <div className={`${cardStyles.collapsedLayer} ${isExpanded ? cardStyles.layerHidden : cardStyles.layerVisible}`} inert={isExpanded}>
        <VerticalStripButton item={item} isExpanded={isExpanded} onSelect={onSelect} />
      </div>
    </div>
  );
}
