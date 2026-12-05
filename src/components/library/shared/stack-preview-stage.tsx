"use client";
// Single responsibility: Reusable /preview iframe host with dark shimmer fast-boot (zero white flash).

import { useCallback, useEffect, useRef, useState } from "react";
import type { CanvasMode, PageSectionInstance, ThemePresetId } from "@/types";
import { useFluidIframeScale } from "@/hooks/use-fluid-iframe-scale";

interface Props {
  sections: PageSectionInstance[]; themePresetId: ThemePresetId;
  canvasMode: CanvasMode; virtualWidth: number; title: string;
}

export function StackPreviewStage({ sections, themePresetId, canvasMode, virtualWidth, title }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const m = useFluidIframeScale(hostRef, virtualWidth);

  const postStack = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "ns:preview-stack", sections, themePresetId, canvasMode },
      window.location.origin,
    );
  }, [sections, themePresetId, canvasMode]);

  useEffect(() => {
    postStack();
    const onMsg = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data?.type === "ns:preview-ready") { setReady(true); postStack(); }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [postStack]);

  return (
    <div ref={hostRef} className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#06050c]/85 p-3">
      <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0b0a14] shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-[width,height] duration-150" style={{ width: m.scaledWidth, height: m.scaledHeight }}>
        {!ready && <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0b0a14]"><div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500/25 border-t-violet-400" /></div>}
        <iframe ref={iframeRef} src="/preview" onLoad={postStack} title={title} className={`origin-top-left border-0 bg-[#0b0a14] transition-opacity duration-200 ${ready ? "opacity-100" : "opacity-0"}`} style={{ width: m.virtualWidth, height: m.virtualHeight, transform: `scale(${m.scale})` }} />
      </div>
    </div>
  );
}
