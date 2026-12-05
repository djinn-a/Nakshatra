"use client";

import { useCallback, useState } from "react";
import type { Page } from "@/types";

interface HistoryState { past: Page[]; present: Page; future: Page[]; }
const MAX_HISTORY = 50;

export function usePageHistory(initialPage: Page) {
  const [state, setState] = useState<HistoryState>({ past: [], present: initialPage, future: [] });

  const commit = useCallback((next: Page, baseSnapshot?: Page) => {
    setState((c) => ({
      past: [...c.past.slice(-(MAX_HISTORY - 1)), baseSnapshot ?? c.present],
      present: next,
      future: [],
    }));
  }, []);

  const replacePresent = useCallback((next: Page) => {
    setState((c) => ({ ...c, present: next, future: [] }));
  }, []);

  const undo = useCallback(() => {
    setState((c) => {
      if (c.past.length === 0) return c;
      const prev = c.past[c.past.length - 1];
      return { past: c.past.slice(0, -1), present: prev, future: [c.present, ...c.future] };
    });
  }, []);

  const redo = useCallback(() => {
    setState((c) => {
      if (c.future.length === 0) return c;
      const [next, ...rest] = c.future;
      return { past: [...c.past, c.present], present: next, future: rest };
    });
  }, []);

  const reset = useCallback((serverPage: Page) => setState({ past: [], present: serverPage, future: [] }), []);
  const syncVersion = useCallback((version: number, updatedAt: string, compositionHash: string) => {
    setState((c) => ({ ...c, present: { ...c.present, version, updatedAt, compositionHash } }));
  }, []);

  return { page: state.present, canUndo: state.past.length > 0, canRedo: state.future.length > 0, commit, replacePresent, undo, redo, reset, syncVersion };
}
