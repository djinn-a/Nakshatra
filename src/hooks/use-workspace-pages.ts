"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { PageSummary, ThemePresetId } from "@/types";
import { createPageApi, deletePageApi, duplicatePageApi, renamePageApi } from "@/lib/client/pages-api";
import { toPageSummary } from "@/lib/client/page-summary";

export function useWorkspacePages(initialPages: PageSummary[], projectId?: string) {
  const router = useRouter();
  const [pages, setPages] = useState<PageSummary[]>(initialPages);
  const [toast, setToast] = useState<string | null>(null);
  const notify = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(null), 2600); };

  const create = async (payload: { name: string; themePresetId: ThemePresetId; presetId?: string }) => {
    const created = await createPageApi({ ...payload, projectId });
    router.push(`/pages/${created.id}`);
  };
  const rename = async (id: string, name: string) => {
    const updated = toPageSummary(await renamePageApi(id, name));
    setPages((p) => p.map((x) => (x.id === id ? updated : x)));
    notify("Page renamed");
  };
  const duplicate = async (page: PageSummary) => {
    const clone = toPageSummary(await duplicatePageApi(page.id));
    setPages((p) => [clone, ...p]);
    notify("Page duplicated");
  };
  const remove = async (id: string) => {
    await deletePageApi(id);
    setPages((p) => p.filter((x) => x.id !== id));
    notify("Page deleted");
  };

  return { pages, toast, create, rename, duplicate, remove };
}
