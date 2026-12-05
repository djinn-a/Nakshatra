"use client";

import { useCallback, useEffect, useRef } from "react";
import type { CanvasMode, Page } from "@/types";
import type { StudioViewport } from "../viewport-switcher";
import { BoardEmpty } from "./board-empty";
import { CanvasToolbar } from "./canvas-toolbar";
import { useIframeScale, type CanvasZoomMode } from "./use-iframe-scale";

interface Props {
  page: Page; selectedId: string | null; highlightedSlotId: string | null;
  viewport: StudioViewport; viewportWidth: number; canvasMode: CanvasMode; zoomMode: CanvasZoomMode; previewFullscreen: boolean;
  onSelect: (id: string) => void; onTextFocus: (instanceId: string, slotId: string) => void;
  onTextCommit: (instanceId: string, slotId: string, value: string, defaultText: string, configKey?: string) => void;
  onViewportChange: (v: StudioViewport) => void; onWidthChange: (w: number) => void;
  onCanvasModeChange: (m: CanvasMode) => void; onZoomChange: (z: CanvasZoomMode) => void; onToggleFullscreen: () => void;
}

export function ResponsivePreviewFrame(p: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const m = useIframeScale(hostRef, p.viewportWidth, p.zoomMode);
  const postSync = useCallback(() => { iframeRef.current?.contentWindow?.postMessage({ type: "ns:preview-sync", page: p.page, selectedId: p.selectedId, canvasMode: p.canvasMode }, window.location.origin); }, [p.page, p.selectedId, p.canvasMode]);
  const postSyncRef = useRef(postSync);
  postSyncRef.current = postSync;
  useEffect(() => { postSync(); }, [postSync]);
  useEffect(() => {
    if (p.selectedId && p.highlightedSlotId) iframeRef.current?.contentWindow?.postMessage({ type: "ns:preview-highlight-slot", instanceId: p.selectedId, slotId: p.highlightedSlotId }, window.location.origin);
  }, [p.selectedId, p.highlightedSlotId]);
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !e.data?.type) return;
      if (e.data.type === "ns:preview-ready") postSyncRef.current();
      if (e.data.type === "ns:preview-select" && typeof e.data.instanceId === "string") p.onSelect(e.data.instanceId);
      if (e.data.type === "ns:preview-text-commit") p.onTextCommit(e.data.instanceId, e.data.slotId, e.data.value, e.data.defaultText, e.data.configKey);
      if (e.data.type === "ns:preview-text-focus") p.onTextFocus(e.data.instanceId, e.data.slotId);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [p.onSelect, p.onTextCommit, p.onTextFocus]);
  const overflowCls = p.zoomMode === "fit" ? "overflow-hidden items-start justify-center" : "ns-scroll overflow-auto items-start justify-start";
  return (
    <div className="flex h-full w-full flex-col">
      <CanvasToolbar viewport={p.viewport} canvasMode={p.canvasMode} zoomMode={p.zoomMode} virtualWidth={m.virtualWidth} scalePercent={Math.round(m.scale * 100)} previewFullscreen={p.previewFullscreen} onViewportChange={p.onViewportChange} onWidthChange={p.onWidthChange} onCanvasModeChange={p.onCanvasModeChange} onZoomChange={p.onZoomChange} onToggleFullscreen={p.onToggleFullscreen} />
      <div ref={hostRef} className={`flex min-h-0 w-full flex-1 ${p.page.sections.length === 0 ? "items-center justify-center" : overflowCls}`}>
        {p.page.sections.length === 0 ? <BoardEmpty /> : <div className="mx-auto shrink-0 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#090812] shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-[width,height] duration-150 ease-out" style={{ width: m.scaledWidth, height: m.scaledHeight }}><iframe ref={iframeRef} src="/preview" onLoad={postSync} title={`${p.viewport} preview`} className="origin-top-left border-0 bg-white" style={{ width: m.virtualWidth, height: m.virtualHeight, transform: `scale(${m.scale})` }} /></div>}
      </div>
    </div>
  );
}
