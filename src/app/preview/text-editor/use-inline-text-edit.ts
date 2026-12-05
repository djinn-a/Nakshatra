"use client";

import { useEffect, type RefObject } from "react";
import type { VariantTextManifest } from "@/types";
import { scanSectionTextNodes } from "./dom-text-scanner";

interface Params {
  rootRef: RefObject<HTMLDivElement | null>; instanceId: string; enabled: boolean; manifest: VariantTextManifest | null; config?: Record<string, unknown>;
}

export function useInlineTextEdit({ rootRef, instanceId, enabled, manifest, config }: Params) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled) return;
    let activeEl: HTMLElement | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const post = (msg: Record<string, unknown>) => window.parent?.postMessage(msg, window.location.origin);

    const onDblClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-ns-slot]");
      if (!el || !root.contains(el) || el.isContentEditable) return;
      e.preventDefault(); e.stopPropagation();
      const slotId = el.dataset.nsSlot!;
      const hit = scanSectionTextNodes(root, manifest, config).find((s) => s.slotId === slotId);
      const defaultText = hit?.defaultText ?? el.innerText.trim();
      const prev = el.innerText;
      const send = (val: string) => post({ type: "ns:preview-text-commit", instanceId, slotId, value: val.replace(/\r\n/g, "\n").trim(), defaultText, configKey: hit?.configKey });
      const commit = () => send(el.innerText ?? "");

      activeEl = el;
      el.contentEditable = "plaintext-only";
      Object.assign(el.style, { outline: "2px solid #8b5cf6", outlineOffset: "2px", borderRadius: "4px" });
      el.focus();
      post({ type: "ns:preview-text-focus", instanceId, slotId, defaultText });

      const onInput = () => { if (timer) clearTimeout(timer); timer = setTimeout(commit, 140); };
      const done = () => {
        if (timer) clearTimeout(timer);
        el.removeAttribute("contenteditable"); el.style.outline = "";
        el.removeEventListener("input", onInput); el.removeEventListener("keydown", onKey); el.removeEventListener("blur", onBlur);
        activeEl = null;
      };
      const onBlur = () => { commit(); done(); };
      const onKey = (ev: KeyboardEvent) => { if (ev.key === "Escape") { el.innerText = prev; send(prev); done(); } else if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); el.blur(); } };
      el.addEventListener("input", onInput); el.addEventListener("keydown", onKey); el.addEventListener("blur", onBlur);
    };
    root.addEventListener("dblclick", onDblClick, true);
    return () => { root.removeEventListener("dblclick", onDblClick, true); activeEl?.blur(); };
  }, [rootRef, instanceId, enabled, manifest, config]);
}
