"use client";
// Single responsibility: Studio-token-driven Tabbed Accordion amenities variant orchestrator.

import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { AMENITIES_DEFAULT_CONFIG, type AmenitiesConfig } from "../../schema";
import { CategoryTabs } from "./components/category-tabs";
import { DesktopAccordionRow } from "./components/desktop-accordion-row";
import { MobileAccordionList } from "./components/mobile-accordion-list";
import { NotchClipDefs } from "./components/notch-clip-defs";
import { TabbedHeader } from "./components/tabbed-header";
import { buildTabbedThemeVars, TABBED_AMENITY_GROUPS, TABBED_HEADER_DEFAULTS } from "./constants/default-groups";
import { useTabbedAccordion } from "./hooks/use-tabbed-accordion";
import shellStyles from "./styles/section-shell.module.css";

export function TabbedAccordionAmenities({ config, resolvedTokens }: SectionRendererProps<AmenitiesConfig>) {
  const c = { ...AMENITIES_DEFAULT_CONFIG, ...config };
  const uid = useId().replace(/:/g, "");
  const desktopClipId = `ta-notch-desktop-${uid}`;
  const mobileClipId = `ta-notch-mobile-${uid}`;
  const headingId = `ta-heading-${uid}`;
  const state = useTabbedAccordion(TABBED_AMENITY_GROUPS);
  const themeVars = buildTabbedThemeVars(resolvedTokens, desktopClipId, mobileClipId);

  return (
    <section aria-labelledby={headingId} aria-label={c.sectionLabel} style={themeVars} className={shellStyles.sectionShell}>
      <NotchClipDefs desktopId={desktopClipId} mobileId={mobileClipId} />
      <div className={shellStyles.innerContainer}>
        <TabbedHeader {...TABBED_HEADER_DEFAULTS} headingId={headingId} />
        <CategoryTabs groups={TABBED_AMENITY_GROUPS} activeGroupId={state.activeGroupId} onSelectGroup={state.selectGroup} idPrefix={`ta-${uid}`} />
        <div className={shellStyles.desktopOnly}>
          <DesktopAccordionRow
            group={state.activeGroup} expandedId={state.expandedDesktopId} idPrefix={`ta-${uid}`}
            onHover={state.hoverDesktop} onLeaveRow={state.leaveDesktopRow} onSelect={state.selectDesktop}
          />
        </div>
        <div className={shellStyles.mobileOnly}>
          <MobileAccordionList group={state.activeGroup} expandedId={state.mobileExpandedId} onToggle={state.toggleMobile} />
        </div>
      </div>
    </section>
  );
}
