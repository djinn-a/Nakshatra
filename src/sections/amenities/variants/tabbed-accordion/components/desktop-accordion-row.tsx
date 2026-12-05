"use client";
// Single responsibility: Desktop/tablet tabpanel row computing dynamic cqi flex-sum & gap CSS variables.

import type { CSSProperties } from "react";
import rowStyles from "../styles/desktop-row.module.css";
import type { TabbedAmenityGroup } from "../types";
import { DesktopAccordionCard } from "./desktop-accordion-card";

interface Props {
  group: TabbedAmenityGroup;
  expandedId: string;
  idPrefix: string;
  onHover: (id: string) => void;
  onLeaveRow: () => void;
  onSelect: (id: string) => void;
}

export function DesktopAccordionRow({ group, expandedId, idPrefix, onHover, onLeaveRow, onSelect }: Readonly<Props>) {
  const count = group.items.length;
  const collapsedCount = Math.max(count - 1, 0);
  const rowVars = {
    "--flex-sum": String(649 + collapsedCount * 118),
    "--row-gaps": `${collapsedCount * 16}px`,
    "--tablet-flex-sum": String(540 + collapsedCount * 74),
    "--tablet-row-gaps": `${collapsedCount * 8}px`,
  } as CSSProperties;

  return (
    <div
      id={`${idPrefix}-panel-${group.id}`}
      role="tabpanel"
      aria-labelledby={`${idPrefix}-tab-${group.id}`}
      onPointerLeave={onLeaveRow}
      style={rowVars}
      className={rowStyles.desktopCardsRow}
    >
      {group.items.map((item) => (
        <DesktopAccordionCard
          key={item.id}
          item={item}
          isExpanded={expandedId === item.id}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
