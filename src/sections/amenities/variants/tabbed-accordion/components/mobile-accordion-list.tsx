"use client";
// Single responsibility: Mobile (<768px) vertical accordion list wrapper.

import type { TabbedAmenityGroup } from "../types";
import { MobileAccordionItem } from "./mobile-accordion-item";

interface Props {
  group: TabbedAmenityGroup;
  expandedId: string;
  onToggle: (id: string) => void;
}

export function MobileAccordionList({ group, expandedId, onToggle }: Readonly<Props>) {
  return (
    <div className="w-full flex flex-col gap-3">
      {group.items.map((item) => (
        <MobileAccordionItem
          key={item.id}
          item={item}
          isExpanded={expandedId === item.id}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
