"use client";
// Single responsibility: Virtualized, idle-queued O(1) lazy section thumbnail scaled via ResizeObserver.
import { memo, useEffect, useRef, useState } from "react";
import type { SectionCategory, SurfaceVariant, ThemePresetId } from "@/types";
import { useInViewport } from "@/hooks/use-in-viewport";
import { useThumbMountQueue } from "@/hooks/use-thumb-mount-queue";
import { resolveSurfaceTokens } from "@/lib/theme";
import { SectionFrame, sectionRegistry } from "@/sections";
import { LazySectionVariant } from "@/sections/lazy-section-variant";
import { hasSectionVariantLoader } from "@/sections/section-variant-loaders";

interface Props {
  sectionTypeId: SectionCategory; variantId: string; themePresetId: ThemePresetId;
  surface?: SurfaceVariant; config?: Record<string, unknown>; className?: string;
}
const VIRTUAL_W = 1360;

export const LiveSectionThumb = memo(function LiveSectionThumb(p: Props) {
  const { ref, inView } = useInViewport("120px");
  const shouldMount = useThumbMountQueue(inView);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.26);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const sync = () => { if (el.clientWidth > 0) setScale(el.clientWidth / VIRTUAL_W); };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const def = sectionRegistry.get(p.sectionTypeId);
  const canRender = Boolean(def && hasSectionVariantLoader(p.sectionTypeId, p.variantId));
  const surface = p.surface ?? "inherit";
  const { preset, tokens } = resolveSurfaceTokens(p.themePresetId, surface);
  const shimmer = <div className="h-full w-full animate-pulse bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent" />;
  return (
    <div ref={(node) => { ref.current = node; boxRef.current = node; }} data-static-preview="true" style={{ contain: "layout style paint" }} className={`relative overflow-hidden bg-[#08070f] ${p.className ?? "aspect-[16/10] w-full"}`}>
      {canRender && shouldMount ? (
        <div className="pointer-events-none origin-top-left" style={{ width: VIRTUAL_W, transform: `scale(${scale})` }}>
          <SectionFrame themePresetId={p.themePresetId} surface={surface}>
            <LazySectionVariant category={p.sectionTypeId} variantId={p.variantId} config={p.config ?? (def!.defaultConfig as Record<string, unknown>)} theme={preset} surface={surface} resolvedTokens={tokens} fallback={shimmer} />
          </SectionFrame>
        </div>
      ) : shimmer}
    </div>
  );
});