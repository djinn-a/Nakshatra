"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Page } from "@/types";
import { resetSectionText, updateSectionText } from "@/lib/client/text-mutations";

interface Params {
  page: Page;
  commit: (next: Page, base?: Page) => void;
  replacePresent: (next: Page) => void;
  scheduleSave: () => void;
}

export function useTextEditActions({ page, commit, replacePresent, scheduleSave }: Params) {
  const [focusedSlotId, setFocusedSlotId] = useState<string | null>(null);
  const baseRef = useRef<Page | null>(null);
  const expectedRef = useRef<Page | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestRef = useRef(page);
  latestRef.current = page;

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const updateText = useCallback(
    (instanceId: string, slotId: string, value: string, defaultText: string, configKey?: string) => {
      if (!baseRef.current) baseRef.current = latestRef.current;
      const next = updateSectionText(latestRef.current, instanceId, slotId, value, defaultText, configKey);
      expectedRef.current = next;
      replacePresent(next);
      scheduleSave();
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (baseRef.current && latestRef.current === expectedRef.current) commit(next, baseRef.current);
        baseRef.current = null;
      }, 350);
    },
    [commit, replacePresent, scheduleSave],
  );

  const resetText = useCallback(
    (instanceId: string, slotId?: string, configKey?: string) => {
      if (timerRef.current) { clearTimeout(timerRef.current); baseRef.current = null; }
      commit(resetSectionText(latestRef.current, instanceId, slotId, configKey));
      scheduleSave();
    },
    [commit, scheduleSave],
  );

  return { focusedSlotId, setFocusedSlotId, updateText, resetText };
}
