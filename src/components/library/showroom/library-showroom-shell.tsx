"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Layers } from "lucide-react";
import type { ProjectSummary } from "@/types";
import { AppShell } from "@/components/shell/app-shell";
import { DashboardTopbar } from "@/components/shell/dashboard-topbar";
import { useAssembleTray } from "@/hooks/use-assemble-tray";
import { useLibraryFilters } from "@/hooks/use-library-filters";
import { usePaginatedList } from "@/hooks/use-paginated-list";
import { filterLibraryCatalog, getLibraryCatalog, type LibraryVariantItem } from "@/lib/library";
import { LibraryCategorySidebar } from "./library-category-sidebar";
import { LibraryFilterBar } from "./library-filter-bar";
import { ShowroomCard } from "./showroom-card";
import { ShowroomEmpty } from "./showroom-empty";
import { useLibraryDuel } from "./use-library-duel";
const AssembleTrayDock = dynamic(() => import("../tray/assemble-tray-dock").then((m) => m.AssembleTrayDock), { ssr: false });
const VariantDuelModal = dynamic(() => import("../duel/variant-duel-modal").then((m) => m.VariantDuelModal), { ssr: false });
const McpConnectModal = dynamic(() => import("@/components/mcp/mcp-connect-modal").then((m) => m.McpConnectModal), { ssr: false });
export function LibraryShowroomShell({ initialProjects, userEmail }: { initialProjects: ProjectSummary[]; userEmail: string }) {
  const router = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);
  const catalog = useMemo(() => getLibraryCatalog(), []);
  const { filters, patch, toggleTheme } = useLibraryFilters(searchRef);
  const tray = useAssembleTray();
  const duel = useLibraryDuel();
  const [ui, setUi] = useState({ mcp: false, palette: false, toast: null as string | null });
  const notify = (toast: string) => { setUi((s) => ({ ...s, toast })); window.setTimeout(() => setUi((s) => ({ ...s, toast: null })), 2200); };
  const visible = useMemo(() => filterLibraryCatalog(catalog, filters), [catalog, filters]);
  const paged = usePaginatedList(visible, 6);
  const commands = useMemo(() => [{ id: "projects", label: "Go to Projects", group: "Navigation", onSelect: () => router.push("/") }, { id: "templates", label: "Browse Templates", group: "Navigation", onSelect: () => router.push("/templates") }, { id: "flip-theme", label: "Toggle Light / Dark", group: "Action", onSelect: toggleTheme }, ...catalog.map((v) => ({ id: v.key, label: `${v.categoryName} — ${v.label}`, group: "Variant", hint: v.variantId, onSelect: () => router.push(`/library/${v.category}/${v.variantId}`) }))], [catalog, router, toggleTheme]);
  const onAddTray = (item: LibraryVariantItem) => { tray.addItem(item); notify(`Added "${item.label}" to Assemble Tray`); };
  return (
    <AppShell activeNav="library" userEmail={userEmail} commands={commands} paletteOpen={ui.palette} onPaletteOpenChange={(palette) => setUi((s) => ({ ...s, palette }))} onSettingsClick={() => setUi((s) => ({ ...s, mcp: true }))} topbar={<DashboardTopbar onOpenPalette={() => setUi((s) => ({ ...s, palette: true }))} onOpenMcp={() => setUi((s) => ({ ...s, mcp: true }))} primaryAction={<span className="inline-flex h-8.5 items-center gap-1.5 rounded-xl border border-violet-400/25 bg-violet-600/15 px-3 text-xs font-medium text-violet-200"><Layers className="h-3.5 w-3.5" />{tray.items.length} in Tray</span>} />}>
      <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
        <LibraryCategorySidebar active={filters.category} onChange={(category) => patch({ category })} />
        <main className="ns-scroll min-w-0 flex-1 overflow-y-auto px-4 pb-32 sm:px-6 lg:px-8">
          <LibraryFilterBar filters={filters} resultCount={visible.length} searchRef={searchRef} duelFirst={duel.duelFirst} onPatch={patch} onToggleTheme={toggleTheme} onCancelDuel={duel.clearDuel} />
          {visible.length === 0 ? <ShowroomEmpty onReset={() => patch({ query: "", category: "all", capability: "all" })} /> : <><section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{paged.sliced.map((item) => <ShowroomCard key={item.key} item={item} themePresetId={filters.themePresetId} inTray={tray.hasVariant(item.category, item.variantId)} inDuel={duel.duelPair.some((d) => d.key === item.key)} duelDisabledReason={duel.getDisabledReason(item)} onAddTray={onAddTray} onToggleDuel={duel.toggleDuel} />)}</section>{paged.hasMore && <div ref={paged.sentinelRef} className="mt-6 flex justify-center"><button type="button" onClick={paged.loadMore} className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.08] hover:text-white">Load more ({paged.remaining} remaining)</button></div>}</>}
        </main>
      </div>
      {tray.items.length > 0 && <AssembleTrayDock items={tray.items} projects={initialProjects} themePresetId={filters.themePresetId} onMove={tray.moveItem} onSurface={tray.setSurface} onRemove={tray.removeItem} onClear={tray.clearTray} onSavedTemplate={(name) => notify(`Saved template "${name}"`)} />}
      {duel.duelPair.length === 2 && <VariantDuelModal pair={[duel.duelPair[0], duel.duelPair[1]]} initialTheme={filters.themePresetId} onClose={duel.clearDuel} onPickWinner={onAddTray} />}
      {ui.mcp && <McpConnectModal open={ui.mcp} onClose={() => setUi((s) => ({ ...s, mcp: false }))} />}
      {ui.toast && <div className="ns-panel-in fixed right-4 bottom-24 z-50 rounded-xl border border-violet-400/25 bg-[#141224] px-4 py-2 text-xs text-white shadow-xl sm:right-5 sm:bottom-20">{ui.toast}</div>}
    </AppShell>
  );
}