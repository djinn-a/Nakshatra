"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import type { PageSummary, Project } from "@/types";
import { McpConnectModal } from "@/components/mcp/mcp-connect-modal";
import { AppShell } from "@/components/shell/app-shell";
import { DashboardTopbar } from "@/components/shell/dashboard-topbar";
import { useWorkspacePages } from "@/hooks/use-workspace-pages";
import { CreatePageModal } from "./create-page-modal";
import { DeletePageDialog } from "./delete-page-dialog";
import { PageCard } from "./page-card";
import { RenamePageModal } from "./rename-page-modal";
import { WorkspaceEmpty } from "./workspace-empty";
import { WorkspaceHeader } from "./workspace-header";
export function WorkspaceShell({ project, initialPages, userEmail }: { project: Project; initialPages: PageSummary[]; userEmail: string }) {
  const router = useRouter();
  const ws = useWorkspacePages(initialPages, project.id);
  const [creating, setCreating] = useState(false);
  const [mcpOpen, setMcpOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [renaming, setRenaming] = useState<PageSummary | null>(null);
  const [deleting, setDeleting] = useState<PageSummary | null>(null);

  const commands = useMemo(() => [
    { id: "new-page", label: "Create New Page", group: "Action", onSelect: () => setCreating(true) },
    { id: "open-library", label: "Browse Section Library", group: "Navigation", onSelect: () => router.push("/library") },
    { id: "open-mcp", label: "Connect MCP Server", group: "Action", onSelect: () => setMcpOpen(true) },
    ...ws.pages.map((p) => ({ id: p.id, label: p.name, group: "Page", hint: `${p.sectionCount} sections`, onSelect: () => router.push(`/pages/${p.id}`) })),
  ], [ws.pages, router]);

  return (
    <AppShell activeNav="projects" userEmail={userEmail} commands={commands} paletteOpen={paletteOpen} onPaletteOpenChange={setPaletteOpen} onSettingsClick={() => setMcpOpen(true)} topbar={<DashboardTopbar onOpenPalette={() => setPaletteOpen(true)} onOpenMcp={() => setMcpOpen(true)} primaryAction={<button type="button" onClick={() => setCreating(true)} className="inline-flex h-8.5 items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition hover:bg-violet-500"><Plus className="h-3.5 w-3.5" />New Page</button>} />}>
      <main className="ns-scroll flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <WorkspaceHeader project={project} />
          {ws.pages.length === 0 ? <WorkspaceEmpty onCreate={() => setCreating(true)} /> : (
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{ws.pages.map((p) => <PageCard key={p.id} page={p} onRename={setRenaming} onDuplicate={ws.duplicate} onDelete={setDeleting} />)}</section>
          )}
        </div>
      </main>
      {creating && <CreatePageModal onClose={() => setCreating(false)} onCreate={async (pl) => { await ws.create(pl); setCreating(false); }} />}
      {renaming && <RenamePageModal page={renaming} onClose={() => setRenaming(null)} onRename={async (id, n) => { await ws.rename(id, n); setRenaming(null); }} />}
      {deleting && <DeletePageDialog page={deleting} onClose={() => setDeleting(null)} onConfirm={async (id) => { await ws.remove(id); setDeleting(null); }} />}
      <McpConnectModal open={mcpOpen} onClose={() => setMcpOpen(false)} />
      {ws.toast && <div className="ns-panel-in fixed right-4 bottom-20 z-50 rounded-xl border border-violet-400/25 bg-[#141224] px-4 py-2 text-xs text-white shadow-xl sm:right-5 sm:bottom-5">{ws.toast}</div>}
    </AppShell>
  );
}
