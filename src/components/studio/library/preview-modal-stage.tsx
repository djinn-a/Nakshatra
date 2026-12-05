"use client";

import { useCallback, useEffect, useRef } from "react";
import type { CanvasMode, PageSectionInstance, ThemePresetId } from "@/types";
import { useIframeScale } from "../board/use-iframe-scale";
import type { StudioViewport } from "../viewport-switcher";

interface Props {
  section: PageSectionInstance;
  themePresetId: ThemePresetId;
  viewport: Exclude<StudioViewport, "tablet">;
  canvasMode: CanvasMode;
  title: string;
}

export function PreviewModalStage({ section, themePresetId, viewport, canvasMode, title }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const m = useIframeScale(hostRef, viewport);

  const postSingle = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "ns:preview-single", section, themePresetId, canvasMode },
      window.location.origin,
    );
  }, [section, themePresetId, canvasMode]);

  useEffect(() => {
    postSingle();
    const onMsg = (e: MessageEvent) => { if (e.origin === window.location.origin && e.data?.type === "ns:preview-ready") postSingle(); };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [postSingle]);

  return (
    <div ref={hostRef} className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-zinc-950/80 p-4">
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl" style={{ width: m.scaledWidth, height: m.scaledHeight }}>
        <iframe ref={iframeRef} src="/preview" onLoad={postSingle} title={title} className="origin-top-left border-0 bg-white" style={{ width: m.virtualWidth, height: m.virtualHeight, transform: `scale(${m.scale})` }} />
      </div>
    </div>
  );
}
