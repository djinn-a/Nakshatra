"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { PageSectionInstance, VariantTextManifest } from "@/types";
import { getVariantTextOverrides, loadVariantTextManifest } from "@/lib/text-content";
import { observeAndApplyOverrides } from "./apply-dom-overrides";
import { useInlineTextEdit } from "./use-inline-text-edit";

interface Props {
  section: PageSectionInstance; editable: boolean; highlightedSlotId: string | null; children: ReactNode;
}

export function TextOverrideLayer({ section, editable, highlightedSlotId, children }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [manifest, setManifest] = useState<VariantTextManifest | null>(null);
  const overrides = useMemo(() => getVariantTextOverrides(section.config, section.variantId), [section.config, section.variantId]);
  const overridesKey = JSON.stringify(overrides);

  useEffect(() => {
    let active = true;
    void loadVariantTextManifest(section.sectionTypeId, section.variantId).then((m) => { if (active) setManifest(m); });
    return () => { active = false; };
  }, [section.sectionTypeId, section.variantId]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return observeAndApplyOverrides(root, overrides, manifest, section.config);
  }, [overridesKey, manifest, section.variantId, section.config]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !highlightedSlotId) return;
    const el = root.querySelector<HTMLElement>(`[data-ns-slot="${CSS.escape(highlightedSlotId)}"]`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.style.outline = "2px dashed #a78bfa"; el.style.outlineOffset = "3px";
    const t = setTimeout(() => { if (!el.isContentEditable) el.style.outline = ""; }, 1200);
    return () => { clearTimeout(t); if (!el.isContentEditable) el.style.outline = ""; };
  }, [highlightedSlotId]);

  useInlineTextEdit({ rootRef, instanceId: section.instanceId, enabled: editable, manifest, config: section.config });
  return <div ref={rootRef} data-ns-text-root={section.instanceId}>{children}</div>;
}
