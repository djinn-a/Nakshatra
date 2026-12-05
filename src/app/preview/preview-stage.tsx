"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { CanvasMode, PageSectionInstance, ThemePresetId } from "@/types";
import { SectionRenderer } from "@/components/studio/board/section-renderer";
import { collectTimelineScopes } from "@/lib/motion-bridge/collect-timeline-scopes";
import { TextOverrideLayer } from "./text-editor/text-override-layer";

interface Props {
  sections: PageSectionInstance[]; themePresetId: ThemePresetId;
  selectedId: string | null; canvasMode: CanvasMode; selectable: boolean;
  highlightedSlot?: { instanceId: string; slotId: string | null } | null;
}

export function PreviewStage({ sections, themePresetId, selectedId, canvasMode, selectable, highlightedSlot }: Props) {
  const mainRef = useRef<HTMLElement>(null);
  const isCompose = canvasMode === "compose";
  const scope = !isCompose ? collectTimelineScopes(sections) : undefined;

  useEffect(() => {
    const el = mainRef.current;
    if (el) scope ? el.style.setProperty("timeline-scope", scope) : el.style.removeProperty("timeline-scope");
  }, [scope]);

  const onCapture = (e: MouseEvent<HTMLElement>) => { if ((e.target as HTMLElement | null)?.closest("a")) e.preventDefault(); };

  return (
    <main ref={mainRef} data-static-preview={isCompose ? "true" : undefined} onClickCapture={onCapture} className="relative min-h-screen transition-colors duration-300">
      {sections.map((section) => {
        const isFloatingNav = section.sectionTypeId === "navbar" && sections.length > 1;
        const ring = selectable && isCompose
          ? selectedId === section.instanceId ? "cursor-pointer ring-2 ring-indigo-500 ring-inset" : "cursor-pointer hover:ring-1 hover:ring-indigo-400/50 hover:ring-inset"
          : "";
        const hiSlot = highlightedSlot?.instanceId === section.instanceId ? highlightedSlot.slotId : null;
        return (
          <div
            key={section.instanceId}
            data-section-slot={section.instanceId}
            onClick={selectable && isCompose ? () => window.parent?.postMessage({ type: "ns:preview-select", instanceId: section.instanceId }, window.location.origin) : undefined}
            className={`${isFloatingNav ? "absolute inset-x-0 top-0 z-50" : "relative"} transition-all duration-200 ${ring}`}
          >
            <TextOverrideLayer section={section} editable={selectable && isCompose} highlightedSlotId={hiSlot}>
              <SectionRenderer section={section} themePresetId={themePresetId} />
            </TextOverrideLayer>
          </div>
        );
      })}
    </main>
  );
}
