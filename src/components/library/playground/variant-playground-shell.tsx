"use client";
// Single responsibility: Composition root for /library/[category]/[variant] Playground with Handoff & Source panel.

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { CanvasMode, PageSectionInstance, ProjectSummary, SectionCategory, SurfaceVariant, ThemePresetId } from "@/types";
import { McpConnectModal } from "@/components/mcp/mcp-connect-modal";
import { AppShell } from "@/components/shell/app-shell";
import { useAssembleTray } from "@/hooks/use-assemble-tray";
import { getLibraryVariant } from "@/lib/library";
import { StackPreviewStage } from "../shared/stack-preview-stage";
import { AssembleTrayDock } from "../tray/assemble-tray-dock";
import { PlaygroundHeader } from "./playground-header";
import { PlaygroundInspector } from "./playground-inspector";
import { PlaygroundToolbar } from "./playground-toolbar";

interface Props { category: SectionCategory; variantId: string; initialProjects: ProjectSummary[]; userEmail: string; }

export function VariantPlaygroundShell({ category, variantId, initialProjects, userEmail }: Props) {
  const router = useRouter();
  const entry = getLibraryVariant(category, variantId)!;
  const tray = useAssembleTray();
  const [st, setSt] = useState({ width: 1440, mode: "interactive" as CanvasMode, theme: "midnight-dark" as ThemePresetId, surface: "inherit" as SurfaceVariant, handoff: true, mcp: false, palette: false });
  useEffect(() => { setSt((s) => ({ ...s, handoff: window.innerWidth >= 1024, width: window.innerWidth < 640 ? 390 : s.width })); }, []);
  const sections = useMemo<PageSectionInstance[]>(() => [{ instanceId: `pg-${entry.key}`, sectionTypeId: entry.category, variantId: entry.variantId, order: 0, surface: st.surface, config: entry.def.defaultConfig as Record<string, unknown>, referenceUrl: null, referenceHash: null }], [st.surface, entry]);
  const commands = useMemo(() => [
    { id: "back-lib", label: "Back to Section Library", group: "Navigation", onSelect: () => router.push("/library") },
    ...entry.def.variants.map((v) => ({ id: v.id, label: `Switch to ${v.label}`, group: "Variant", onSelect: () => router.push(`/library/${entry.category}/${v.id}`) })),
  ], [entry, router]);

  return (
    <AppShell activeNav="library" userEmail={userEmail} defaultCollapsed commands={commands} paletteOpen={st.palette} onPaletteOpenChange={(palette) => setSt((s) => ({ ...s, palette }))} onSettingsClick={() => setSt((s) => ({ ...s, mcp: true }))} topbar={<PlaygroundHeader entry={entry} />}>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <PlaygroundToolbar width={st.width} mode={st.mode} theme={st.theme} surface={st.surface} inTray={tray.hasVariant(entry.category, entry.variantId)} handoffOpen={st.handoff} onWidth={(width) => setSt((s) => ({ ...s, width }))} onMode={(mode) => setSt((s) => ({ ...s, mode }))} onTheme={() => setSt((s) => ({ ...s, theme: s.theme === "midnight-dark" ? "minimal-light" : "midnight-dark" }))} onSurface={(surface) => setSt((s) => ({ ...s, surface }))} onAddTray={() => tray.addItem(entry, st.surface)} onToggleHandoff={() => setSt((s) => ({ ...s, handoff: !s.handoff }))} />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <StackPreviewStage sections={sections} themePresetId={st.theme} canvasMode={st.mode} virtualWidth={st.width} title={`${entry.label} playground`} />
          {st.handoff && <PlaygroundInspector entry={entry} theme={st.theme} surface={st.surface} onClose={() => setSt((s) => ({ ...s, handoff: false }))} />}
        </div>
      </div>
      <AssembleTrayDock items={tray.items} projects={initialProjects} themePresetId={st.theme} onMove={tray.moveItem} onSurface={tray.setSurface} onRemove={tray.removeItem} onClear={tray.clearTray} />
      <McpConnectModal open={st.mcp} onClose={() => setSt((s) => ({ ...s, mcp: false }))} />
    </AppShell>
  );
}
