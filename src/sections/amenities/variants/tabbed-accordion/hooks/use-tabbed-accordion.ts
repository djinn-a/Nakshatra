"use client";
// Single responsibility: Tab selection + collapsed-on-load desktop hover-preview/click-pin & mobile state.

import { useCallback, useMemo, useState } from "react";
import type { TabbedAmenityGroup } from "../types";

export function useTabbedAccordion(groups: readonly TabbedAmenityGroup[]) {
  const [activeGroupId, setActiveGroupId] = useState<string>(() => groups[0]?.id ?? "");
  const [pinnedDesktopId, setPinnedDesktopId] = useState<string>("");
  const [hoveredDesktopId, setHoveredDesktopId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string>("");

  const activeGroup = useMemo(() => groups.find((g) => g.id === activeGroupId) ?? groups[0], [groups, activeGroupId]);
  const expandedDesktopId = hoveredDesktopId ?? pinnedDesktopId;

  const selectGroup = useCallback((groupId: string) => {
    setActiveGroupId(groupId);
    setPinnedDesktopId("");
    setHoveredDesktopId(null);
    setMobileExpandedId("");
  }, []);

  const hoverDesktop = useCallback((itemId: string) => setHoveredDesktopId(itemId), []);
  const leaveDesktopRow = useCallback(() => setHoveredDesktopId(null), []);

  const selectDesktop = useCallback((itemId: string) => {
    setPinnedDesktopId((prev) => (prev === itemId ? "" : itemId));
    setHoveredDesktopId(null);
  }, []);

  const toggleMobile = useCallback((itemId: string) => {
    setMobileExpandedId((prev) => (prev === itemId ? "" : itemId));
  }, []);

  return {
    activeGroup, activeGroupId: activeGroup?.id ?? "", pinnedDesktopId, expandedDesktopId,
    mobileExpandedId, selectGroup, hoverDesktop, leaveDesktopRow, selectDesktop, toggleMobile,
  };
}
