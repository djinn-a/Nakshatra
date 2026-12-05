"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Page } from "@/types";
import { ConflictResponseError, savePageApi } from "@/lib/client/pages-api";
import { useBeforeUnloadGuard } from "./use-before-unload";

export type SaveStatus = "saved" | "unsaved" | "saving" | "error" | "conflict";

export function useSingleFlightSave(page: Page, onSaved: (serverPage: Page) => void) {
  const [status, setStatus] = useState<SaveStatus>("saved");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [conflictPage, setConflictPage] = useState<Page | null>(null);
  const inFlight = useRef(false);
  const queued = useRef(false);
  const latest = useRef(page);
  const versionRef = useRef(page.version);
  latest.current = page;
  useBeforeUnloadGuard(status === "unsaved" || status === "saving" || status === "error");

  const flush = useCallback(async (overrideVersion?: number): Promise<Page | null> => {
    if (inFlight.current) { queued.current = true; return null; }
    inFlight.current = true; queued.current = false;
    setStatus("saving"); setErrorMessage(null);
    let savedResult: Page | null = null;
    try {
      const saved = await savePageApi(latest.current, overrideVersion ?? versionRef.current);
      versionRef.current = saved.version; setConflictPage(null); onSaved(saved);
      savedResult = saved;
      setStatus(queued.current ? "unsaved" : "saved");
    } catch (err) {
      if (err instanceof ConflictResponseError) { setConflictPage(err.serverPage); setStatus("conflict"); }
      else { setErrorMessage(err instanceof Error ? err.message : "Save failed"); setStatus("error"); }
    } finally {
      inFlight.current = false;
      if (queued.current) void flush();
    }
    return savedResult;
  }, [onSaved]);

  useEffect(() => {
    if (status !== "unsaved") return;
    const t = window.setTimeout(() => { void flush(); }, 600);
    return () => window.clearTimeout(t);
  }, [status, page, flush]);

  const syncServerVersion = useCallback((v: number) => { versionRef.current = v; setConflictPage(null); setStatus("saved"); }, []);
  const scheduleSave = useCallback(() => setStatus("unsaved"), []);
  return { status, errorMessage, conflictPage, scheduleSave, saveNow: () => flush(), forceOverwrite: () => conflictPage && void flush(conflictPage.version), syncServerVersion };
}
