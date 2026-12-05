"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Minimize2 } from "lucide-react";
import type { CanvasMode, Page, PageSummary } from "@/types";
import { McpConnectModal } from "@/components/mcp/mcp-connect-modal";
import { AppShell } from "@/components/shell/app-shell";
import { useStudioController } from "@/hooks/use-studio-controller";
import { useStudioPageActions } from "@/hooks/use-studio-page-actions";
import { ResponsivePreviewFrame } from "./board/responsive-preview-frame";
import type { CanvasZoomMode } from "./board/use-iframe-scale";
import { ConflictBanner } from "./conflict-banner";
import { HandoffModal } from "./handoff/handoff-modal";
import { CompositionInspector } from "./inspector/composition-inspector";
import type { InspectorTabId } from "./inspector/inspector-tabs";
import { SectionLibraryPanel } from "./library/section-library-panel";
import { StudioTopbar } from "./studio-topbar";
import type { StudioViewport } from "./viewport-switcher";
const VP_WIDTH: Record<StudioViewport, number> = { desktop: 1440, tablet: 768, mobile: 390 };
const widthToVp = (w: number): StudioViewport => (w >= 1024 ? "desktop" : w >= 640 ? "tablet" : "mobile");
export function StudioShell({ initialPage, initialSelectedId, siblingPages, userEmail }: { initialPage: Page; initialSelectedId: string | null; siblingPages: PageSummary[]; userEmail: string }) {
  const c = useStudioController(initialPage, initialSelectedId);
  const [ui, setUi] = useState({ mcp: false, palette: false, full: false, leftCol: false, rightCol: false, swapMode: false, drawer: "none" as "none" | "library" | "inspector", vpWidth: 1440, mode: "compose" as CanvasMode, zoom: "fit" as CanvasZoomMode, tab: "page" as InspectorTabId });
  const libRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (window.innerWidth < 640) setUi((s) => ({ ...s, vpWidth: 390 })); }, []);
  const patchUi = useCallback((p: Partial<typeof ui>) => setUi((s) => ({ ...s, ...p })), []);
  const toggleDrawer = useCallback((d: "library" | "inspector") => setUi((s) => ({ ...s, drawer: s.drawer === d ? "none" : d })), []);
  const toggleTheme = () => c.setTheme(c.page.themePresetId === "midnight-dark" ? "minimal-light" : "midnight-dark");
  const togglePreview = () => setUi((s) => ({ ...s, full: !s.full, swapMode: false, drawer: "none", mode: !s.full ? "interactive" : "compose" }));
  const onSelect = useCallback((id: string) => { c.setSelectedId(id); c.setFocusedSlotId(null); patchUi({ tab: "layers", rightCol: false }); }, [c, patchUi]);
  const onTextFocus = useCallback((id: string, slotId: string) => { c.setSelectedId(id); c.setFocusedSlotId(slotId); patchUi({ tab: "content", rightCol: false }); }, [c, patchUi]);
  const focusLib = () => { patchUi({ drawer: "library", leftCol: false, swapMode: false }); libRef.current?.focus(); };
  const actions = useStudioPageActions({ page: c.page, siblingPages, onAddSection: c.add, onToggleTheme: toggleTheme, onTogglePreview: togglePreview, onOpenHandoff: () => c.setHandoffTarget({ kind: "page" }), onOpenMcp: () => patchUi({ mcp: true }) });
  return (
    <AppShell activeNav="projects" userEmail={userEmail} defaultCollapsed hideChrome={ui.full} commands={actions.commands} paletteOpen={ui.palette} onPaletteOpenChange={(palette) => patchUi({ palette })} onSettingsClick={() => patchUi({ tab: "settings", drawer: "inspector", rightCol: false })} topbar={<StudioTopbar pageId={c.page.id} siblingPages={siblingPages} pageName={c.page.name} version={c.page.version} themePresetId={c.page.themePresetId} previewFullscreen={ui.full} activeDrawer={ui.drawer} onToggleDrawer={toggleDrawer} onThemeToggle={toggleTheme} onTogglePreview={togglePreview} onOpenPalette={() => patchUi({ palette: true })} onOpenHandoff={() => c.setHandoffTarget({ kind: "page" })} onOpenMcp={() => patchUi({ mcp: true })} />}>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        {c.save.status === "conflict" && c.save.conflictPage && <ConflictBanner serverVersion={c.save.conflictPage.version} onReload={c.acceptConflict} onForceOverwrite={() => void c.save.forceOverwrite()} />}
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          {!ui.full && <SectionLibraryPanel themePresetId={c.page.themePresetId} searchInputRef={libRef} mobileOpen={ui.drawer === "library"} collapsed={ui.leftCol} swapTarget={ui.swapMode ? c.selectedSection : null} onCloseMobile={() => patchUi({ drawer: "none" })} onToggleCollapse={() => patchUi({ leftCol: !ui.leftCol })} onAddSection={c.add} onSwapVariant={(variantId) => c.updateMeta({ variantId })} onExitSwap={() => patchUi({ swapMode: false })} />}
          <main className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden bg-[#06050b]/60 p-2 sm:p-3.5">
            <ResponsivePreviewFrame page={c.page} selectedId={c.selectedId} highlightedSlotId={c.focusedSlotId} viewport={widthToVp(ui.vpWidth)} viewportWidth={ui.vpWidth} canvasMode={ui.mode} zoomMode={ui.zoom} previewFullscreen={ui.full} onSelect={onSelect} onTextCommit={c.updateText} onTextFocus={onTextFocus} onViewportChange={(v) => patchUi({ vpWidth: VP_WIDTH[v] })} onWidthChange={(vpWidth) => patchUi({ vpWidth })} onCanvasModeChange={(mode) => patchUi({ mode })} onZoomChange={(zoom) => patchUi({ zoom })} onToggleFullscreen={togglePreview} />
            {ui.full && <button type="button" onClick={togglePreview} className="ns-panel-in fixed right-6 bottom-6 z-40 inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-[#131124]/95 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] backdrop-blur-md transition hover:bg-violet-600"><Minimize2 className="h-3.5 w-3.5" />Exit Preview</button>}
          </main>
          {!ui.full && <CompositionInspector page={c.page} activeTab={ui.tab} selectedSection={c.selectedSection} focusedSlotId={c.focusedSlotId} viewport={widthToVp(ui.vpWidth)} saveStatus={c.save.status} canUndo={c.canUndo} canRedo={c.canRedo} duplicating={actions.duplicating} deleting={actions.deleting} mobileOpen={ui.drawer === "inspector"} collapsed={ui.rightCol} onCloseMobile={() => patchUi({ drawer: "none" })} onToggleCollapse={() => patchUi({ rightCol: !ui.rightCol })} onTabChange={(tab) => patchUi({ tab })} onSelect={c.setSelectedId} onReorder={c.reorder} onUpdate={c.updateMeta} onBrowseVariants={() => patchUi({ swapMode: true, leftCol: false, drawer: "library" })} onUpdateText={(slotId, value, def, cfgKey) => { if (c.selectedId) c.updateText(c.selectedId, slotId, value, def, cfgKey); }} onResetText={(slotId, cfgKey) => { if (c.selectedId) c.resetText(c.selectedId, slotId, cfgKey); }} onHighlightSlot={c.setFocusedSlotId} onDuplicateSection={c.duplicate} onHandoffSection={(id) => c.setHandoffTarget({ kind: "section", instanceId: id })} onRemoveSection={c.remove} onUpdatePageInfo={c.updatePageInfo} onViewportChange={(v) => patchUi({ vpWidth: VP_WIDTH[v] })} onThemeChange={c.setTheme} onDuplicatePage={() => void actions.duplicatePage()} onDeletePage={() => void actions.deletePage()} onFullscreenPreview={togglePreview} onFocusLibrary={focusLib} onOpenHandoff={() => c.setHandoffTarget({ kind: "page" })} onOpenMcp={() => patchUi({ mcp: true })} onSave={() => void c.manualSave()} onUndo={c.undo} onRedo={c.redo} />}
        </div>
      </div>
      <HandoffModal page={c.page} target={c.handoffTarget} onClose={() => c.setHandoffTarget(null)} />
      <McpConnectModal open={ui.mcp} onClose={() => patchUi({ mcp: false })} />
    </AppShell>
  );
}
