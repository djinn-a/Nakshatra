"use client";
// Single responsibility: WAI-ARIA sliding pill category tabs with roving tabIndex & keyboard nav.

import { type KeyboardEvent, useRef } from "react";
import { useTabPill } from "../hooks/use-tab-pill";
import tabStyles from "../styles/tab-bar.module.css";
import type { TabbedAmenityGroup } from "../types";

interface Props { groups: readonly TabbedAmenityGroup[]; activeGroupId: string; onSelectGroup: (id: string) => void; idPrefix: string; }

export function CategoryTabs({ groups, activeGroupId, onSelectGroup, idPrefix }: Readonly<Props>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pill = useTabPill(containerRef, activeGroupId, groups.length);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = groups.length - 1;
    const map: Record<string, number> = { ArrowRight: idx === last ? 0 : idx + 1, ArrowLeft: idx === 0 ? last : idx - 1, Home: 0, End: last };
    const next = map[e.key];
    if (next === undefined || !groups[next]) return;
    e.preventDefault();
    onSelectGroup(groups[next].id);
    containerRef.current?.querySelector<HTMLButtonElement>(`[data-tab-id="${CSS.escape(groups[next].id)}"]`)?.focus();
  };

  return (
    <div ref={containerRef} role="tablist" aria-label="Amenity Categories" className={tabStyles.tabsContainer}>
      {pill.ready && (
        <span className={tabStyles.activePill} style={{ transform: `translate3d(${pill.left}px, 0, 0)`, width: `${pill.width}px` }} aria-hidden="true" />
      )}
      {groups.map((g, idx) => {
        const active = g.id === activeGroupId;
        return (
          <button
            key={g.id} id={`${idPrefix}-tab-${g.id}`} role="tab" type="button" tabIndex={active ? 0 : -1}
            aria-selected={active} aria-controls={`${idPrefix}-panel-${g.id}`} data-tab-id={g.id}
            onClick={() => onSelectGroup(g.id)} onKeyDown={(e) => onKeyDown(e, idx)}
            className="relative z-10 shrink-0 border-0 cursor-pointer rounded-full inline-flex items-center justify-center px-3.5 md:px-5 py-1.5 text-[13px] md:text-[14px] whitespace-nowrap select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: active && !pill.ready ? "var(--ta-accent)" : "transparent", color: active ? "var(--ta-accent-fg)" : "var(--ta-fg)", fontWeight: active ? 600 : 400, outlineColor: "var(--ta-accent)" }}
          >
            {g.label}
          </button>
        );
      })}
    </div>
  );
}
