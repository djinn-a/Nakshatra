"use client";

import { useCallback, useMemo, useState } from "react";
import type { Page, SectionCategory, SurfaceVariant, ThemePresetId } from "@/types";
import type { HandoffTarget } from "@/components/studio/handoff/handoff-modal";
import { appendSection, duplicateSection, removeSection, reorderSections, updateSectionMeta } from "@/lib/client/page-mutations";
import { computeCompositionHash } from "@/lib/hash";
import { usePageHistory } from "./use-page-history";
import { useSingleFlightSave } from "./use-single-flight-save";
import { useStudioShortcuts } from "./use-studio-shortcuts";
import { useTextEditActions } from "./use-text-edit-actions";
import { useUrlSectionSync } from "./use-url-section-sync";

export function useStudioController(initialPage: Page, initialSelectedId: string | null) {
  const history = usePageHistory(initialPage);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedId && initialPage.sections.some((s) => s.instanceId === initialSelectedId)
      ? initialSelectedId : (initialPage.sections[0]?.instanceId ?? null),
  );
  const [handoffTarget, setHandoffTarget] = useState<HandoffTarget | null>(null);
  useUrlSectionSync(selectedId);

  const onSaved = useCallback((s: Page) => history.syncVersion(s.version, s.updatedAt, s.compositionHash), [history]);
  const save = useSingleFlightSave(history.page, onSaved);

  const effectivePage = useMemo(() => ({
    ...history.page, compositionHash: computeCompositionHash(history.page.themePresetId, history.page.sections),
  }), [history.page]);

  const mutate = useCallback((next: Page) => { history.commit(next); save.scheduleSave(); }, [history, save]);
  const manualSave = useCallback(async () => { await save.saveNow(); }, [save]);
  const text = useTextEditActions({ page: effectivePage, commit: history.commit, replacePresent: history.replacePresent, scheduleSave: save.scheduleSave });

  const selectedIndex = effectivePage.sections.findIndex((s) => s.instanceId === selectedId);
  const selectedSection = selectedIndex >= 0 ? effectivePage.sections[selectedIndex] : null;
  const add = (t: SectionCategory, v?: string) => { const r = appendSection(effectivePage, t, v); mutate(r.page); setSelectedId(r.instanceId); };
  const duplicate = (id: string) => { const r = duplicateSection(effectivePage, id); mutate(r.page); setSelectedId(r.newId); };
  const remove = (id: string) => { const n = removeSection(effectivePage, id); mutate(n); if (selectedId === id) setSelectedId(n.sections[0]?.instanceId ?? null); };
  const reorder = (f: number, t: number) => mutate(reorderSections(effectivePage, f, t));
  const updateMeta = (patch: { variantId?: string; surface?: SurfaceVariant }) => selectedId && mutate(updateSectionMeta(effectivePage, selectedId, patch));
  const setTheme = (id: ThemePresetId) => mutate({ ...effectivePage, themePresetId: id, sections: effectivePage.sections.map((s) => ({ ...s, surface: "inherit" })) });
  const updatePageInfo = (patch: { name?: string; description?: string }) => mutate({ ...effectivePage, ...patch });
  const undo = () => { history.undo(); save.scheduleSave(); };
  const redo = () => { history.redo(); save.scheduleSave(); };
  const acceptConflict = () => { if (save.conflictPage) { history.reset(save.conflictPage); save.syncServerVersion(save.conflictPage.version); } };

  useStudioShortcuts({ onSave: () => void manualSave(), onUndo: undo, onRedo: redo, onMoveUp: () => { if (selectedIndex > 0) reorder(selectedIndex, selectedIndex - 1); }, onMoveDown: () => { if (selectedIndex >= 0 && selectedIndex < effectivePage.sections.length - 1) reorder(selectedIndex, selectedIndex + 1); }, onDelete: () => { if (selectedId) remove(selectedId); } });

  return { page: effectivePage, handoffTarget, setHandoffTarget, canUndo: history.canUndo, canRedo: history.canRedo, save, manualSave, selectedId, setSelectedId, selectedIndex, selectedSection, add, duplicate, remove, reorder, updateMeta, setTheme, updatePageInfo, undo, redo, acceptConflict, ...text };
}
