"use client";
// Single responsibility: Async Create-New-Page / Append-to-Existing-Page controller for ShipToProjectModal.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { PageSummary, ProjectSummary, ThemePresetId } from "@/types";
import { createPageApi, getPageApi, listPagesApi, savePageApi } from "@/lib/client/pages-api";
import { listProjectsApi } from "@/lib/client/projects-api";
import { trayItemsToSections, type TrayItem } from "@/lib/library";

export function useShipTray(items: readonly TrayItem[], initialProjects: ProjectSummary[], initialTheme: ThemePresetId, onShipped: () => void) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectSummary[]>(initialProjects);
  const [mode, setMode] = useState<"create" | "append">("create");
  const [projectId, setProjectId] = useState(initialProjects[0]?.id ?? "");
  const [pageName, setPageName] = useState("Composed Landing Page");
  const [theme, setTheme] = useState<ThemePresetId>(initialTheme);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [targetPageId, setTargetPageId] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (projects.length > 0) return;
    listProjectsApi().then((list) => { setProjects(list); if (list[0]) setProjectId(list[0].id); }).catch(() => {});
  }, [projects.length]);

  useEffect(() => {
    if (mode !== "append" || !projectId) return;
    listPagesApi(projectId).then((list) => { setPages(list); setTargetPageId(list[0]?.id ?? ""); }).catch(() => setPages([]));
  }, [mode, projectId]);

  const ship = async () => {
    setBusy(true); setErr(null);
    try {
      if (mode === "create") {
        const created = await createPageApi({ projectId: projectId || undefined, name: pageName.trim() || "Untitled Page", themePresetId: theme, sections: trayItemsToSections(items) });
        onShipped(); router.push(`/pages/${created.id}`);
      } else {
        if (!targetPageId) throw new Error("Select a target page first.");
        const existing = await getPageApi(targetPageId);
        await savePageApi({ ...existing, sections: [...existing.sections, ...trayItemsToSections(items, existing.sections.length)] }, existing.version);
        onShipped(); router.push(`/pages/${existing.id}`);
      }
    } catch (e) { setErr(e instanceof Error ? e.message : "Failed to ship sections"); setBusy(false); }
  };

  return { projects, mode, setMode, projectId, setProjectId, pageName, setPageName, theme, setTheme, pages, targetPageId, setTargetPageId, busy, err, ship };
}