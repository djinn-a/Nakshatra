"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Page, PageSummary, SectionCategory } from "@/types";
import type { CommandItem } from "@/components/shell/command-palette";
import { deletePageApi, duplicatePageApi } from "@/lib/client/pages-api";
import { sectionRegistry } from "@/sections";

interface Params {
  page: Page; siblingPages: PageSummary[]; onAddSection: (typeId: SectionCategory) => void;
  onToggleTheme: () => void; onTogglePreview: () => void; onOpenHandoff: () => void; onOpenMcp: () => void;
}

export function useStudioPageActions(p: Params) {
  const router = useRouter();
  const [duplicating, setDuplicating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const duplicatePage = async () => {
    setDuplicating(true);
    try { const clone = await duplicatePageApi(p.page.id); router.push(`/pages/${clone.id}`); }
    finally { setDuplicating(false); }
  };

  const deletePage = async () => {
    setDeleting(true);
    try { await deletePageApi(p.page.id); router.push(p.page.projectId ? `/projects/${p.page.projectId}` : "/"); }
    finally { setDeleting(false); }
  };

  const commands = useMemo<CommandItem[]>(() => [
    { id: "cmd-preview", label: "Toggle Fullscreen Live Preview", group: "Studio", onSelect: p.onTogglePreview },
    { id: "cmd-export", label: "Export AI Handoff Package", group: "Studio", onSelect: p.onOpenHandoff },
    { id: "cmd-mcp", label: "Connect MCP Server", group: "Studio", onSelect: p.onOpenMcp },
    { id: "cmd-theme", label: "Toggle Light / Dark Theme", group: "Studio", onSelect: p.onToggleTheme },
    ...sectionRegistry.list().map((s) => ({ id: `add-${s.id}`, label: `Add ${s.name} Section`, group: "Section", onSelect: () => p.onAddSection(s.id) })),
    ...p.siblingPages.filter((pg) => pg.id !== p.page.id).map((pg) => ({ id: `pg-${pg.id}`, label: `Switch to ${pg.name}`, group: "Page", onSelect: () => router.push(`/pages/${pg.id}`) })),
  ], [p, router]);

  return { duplicating, deleting, duplicatePage, deletePage, commands };
}
