"use client";
import { Layers, PanelRightOpen, X } from "lucide-react";
import type { Page, PageSectionInstance, SurfaceVariant, ThemePresetId } from "@/types";
import type { SaveStatus } from "@/hooks/use-single-flight-save";
import type { StudioViewport } from "../viewport-switcher";
import { ContentEditorTab } from "./content/content-editor-tab";
import { InspectorFooter } from "./inspector-footer";
import { InspectorTabs, type InspectorTabId } from "./inspector-tabs";
import { PageInfoTab } from "./page-info-tab";
import { PageMapPanel } from "./page-map-panel";
import { PageSettingsTab } from "./page-settings-tab";
import { SectionVariantCard } from "./section-variant-card";

interface Props {
  page: Page; activeTab: InspectorTabId; selectedSection: PageSectionInstance | null; focusedSlotId: string | null;
  viewport: StudioViewport; saveStatus: SaveStatus; canUndo: boolean; canRedo: boolean; duplicating: boolean; deleting: boolean;
  mobileOpen?: boolean; collapsed?: boolean; onCloseMobile?: () => void; onToggleCollapse?: () => void;
  onTabChange: (t: InspectorTabId) => void; onSelect: (id: string) => void; onReorder: (f: number, t: number) => void;
  onUpdate: (patch: { variantId?: string; surface?: SurfaceVariant }) => void; onBrowseVariants: () => void;
  onUpdateText: (slotId: string, value: string, defaultText: string, configKey?: string) => void;
  onResetText: (slotId?: string, configKey?: string) => void; onHighlightSlot: (slotId: string | null) => void;
  onDuplicateSection: (id: string) => void; onHandoffSection: (id: string) => void; onRemoveSection: (id: string) => void;
  onUpdatePageInfo: (patch: { name?: string; description?: string }) => void; onViewportChange: (v: StudioViewport) => void;
  onThemeChange: (id: ThemePresetId) => void; onDuplicatePage: () => void; onDeletePage: () => void;
  onFullscreenPreview: () => void; onFocusLibrary: () => void; onOpenHandoff: () => void; onOpenMcp: () => void;
  onSave: () => void; onUndo: () => void; onRedo: () => void;
}

export function CompositionInspector(p: Props) {
  if (p.collapsed && !p.mobileOpen) return (
    <aside className="hidden h-full w-10 shrink-0 flex-col items-center gap-3 border-l border-white/[0.08] bg-[#0b0a15]/85 py-3 xl:flex">
      <button type="button" onClick={p.onToggleCollapse} title="Expand Inspector" aria-label="Expand Inspector" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"><PanelRightOpen className="h-4 w-4" /></button>
      <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">{p.page.sections.length}</span><Layers className="h-3.5 w-3.5 text-zinc-500" />
    </aside>
  );
  return (
    <>
      {p.mobileOpen && <div onClick={p.onCloseMobile} className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs xl:hidden" aria-hidden="true" />}
      <aside className={`${p.mobileOpen ? "fixed top-14 right-0 bottom-14 z-40 flex sm:bottom-0" : "hidden xl:flex"} w-[min(20rem,88vw)] shrink-0 flex-col border-l border-white/[0.08] bg-[#0b0a15]/95 backdrop-blur-md xl:static xl:h-full xl:w-76 xl:bg-[#0b0a15]/85`}>
        {p.onCloseMobile && <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2 xl:hidden"><span className="text-xs font-semibold text-white">Inspector</span><button type="button" onClick={p.onCloseMobile} aria-label="Close inspector" className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white"><X className="h-3.5 w-3.5" /></button></div>}
        <InspectorTabs active={p.activeTab} onChange={p.onTabChange} onCollapse={p.onToggleCollapse} />
        {p.activeTab === "page" && <PageInfoTab page={p.page} viewport={p.viewport} duplicating={p.duplicating} onUpdatePageInfo={p.onUpdatePageInfo} onViewportChange={p.onViewportChange} onThemeChange={p.onThemeChange} onDuplicatePage={p.onDuplicatePage} onFullscreenPreview={p.onFullscreenPreview} onFocusLibrary={p.onFocusLibrary} />}
        {p.activeTab === "layers" && <div className="flex min-h-0 flex-1 flex-col"><PageMapPanel sections={p.page.sections} selectedId={p.selectedSection?.instanceId ?? null} onSelect={p.onSelect} onReorder={p.onReorder} onDuplicate={p.onDuplicateSection} onHandoff={p.onHandoffSection} onRemove={p.onRemoveSection} />{p.selectedSection && <SectionVariantCard section={p.selectedSection} onUpdate={p.onUpdate} onBrowseVariants={p.onBrowseVariants} />}</div>}
        {p.activeTab === "content" && <ContentEditorTab section={p.selectedSection} focusedSlotId={p.focusedSlotId} onUpdateText={p.onUpdateText} onResetText={p.onResetText} onHighlightSlot={p.onHighlightSlot} />}
        {p.activeTab === "settings" && <PageSettingsTab page={p.page} deleting={p.deleting} onOpenHandoff={p.onOpenHandoff} onOpenMcp={p.onOpenMcp} onDeletePage={p.onDeletePage} />}
        <InspectorFooter status={p.saveStatus} canUndo={p.canUndo} canRedo={p.canRedo} onSave={p.onSave} onUndo={p.onUndo} onRedo={p.onRedo} />
      </aside>
    </>
  );
}
