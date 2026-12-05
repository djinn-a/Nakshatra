"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FolderPlus, Search } from "lucide-react";
import type { ProjectSummary } from "@/types";
import { McpConnectModal } from "@/components/mcp/mcp-connect-modal";
import { AppShell } from "@/components/shell/app-shell";
import { DashboardTopbar } from "@/components/shell/dashboard-topbar";
import { useProjects } from "@/hooks/use-projects";
import { ProjectCard } from "./project-card";
import { CreateProjectModal, DeleteProjectDialog, RenameProjectModal } from "./project-modals";

export function ProjectsShell({ initialProjects, userEmail }: { initialProjects: ProjectSummary[]; userEmail: string }) {
  const router = useRouter();
  const pr = useProjects(initialProjects);
  const [st, setSt] = useState({ query: "", creating: false, mcp: false, palette: false, renaming: null as ProjectSummary | null, deleting: null as ProjectSummary | null });
  const filtered = useMemo(() => { const q = st.query.trim().toLowerCase(); return q ? pr.projects.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(q)) : pr.projects; }, [pr.projects, st.query]);
  const totalPages = useMemo(() => pr.projects.reduce((n, p) => n + p.pageCount, 0), [pr.projects]);
  const commands = useMemo(() => [
    { id: "new-project", label: "Create New Project", group: "Action", onSelect: () => setSt((s) => ({ ...s, creating: true })) },
    { id: "open-library", label: "Browse Section Library", group: "Navigation", onSelect: () => router.push("/library") },
    { id: "open-templates", label: "Browse Templates", group: "Navigation", onSelect: () => router.push("/templates") },
    { id: "open-mcp", label: "Connect MCP Server", group: "Action", onSelect: () => setSt((s) => ({ ...s, mcp: true })) },
    ...pr.projects.map((p) => ({ id: p.id, label: p.name, group: "Project", hint: `${p.pageCount} pages`, onSelect: () => router.push(`/projects/${p.id}`) })),
  ], [pr.projects, router]);
  return (
    <AppShell activeNav="projects" userEmail={userEmail} commands={commands} paletteOpen={st.palette} onPaletteOpenChange={(palette) => setSt((s) => ({ ...s, palette }))} onSettingsClick={() => setSt((s) => ({ ...s, mcp: true }))} topbar={<DashboardTopbar onOpenPalette={() => setSt((s) => ({ ...s, palette: true }))} onOpenMcp={() => setSt((s) => ({ ...s, mcp: true }))} primaryAction={<button type="button" onClick={() => setSt((s) => ({ ...s, creating: true }))} className="inline-flex h-8.5 items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition hover:bg-violet-500"><FolderPlus className="h-3.5 w-3.5" />New Project</button>} />}>
      <main className="ns-scroll flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><h1 className="text-xl font-semibold tracking-tight text-white">Projects</h1><p className="mt-1 text-xs text-zinc-400">{pr.projects.length} {pr.projects.length === 1 ? "project" : "projects"} · {totalPages} total {totalPages === 1 ? "page" : "pages"} · Live code-first compositions.</p></div>
            {pr.projects.length > 0 && <div className="relative w-full sm:w-64"><Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" /><input value={st.query} onChange={(e) => setSt((s) => ({ ...s, query: e.target.value }))} placeholder="Filter projects..." className="w-full rounded-xl border border-white/[0.09] bg-white/[0.03] py-2 pr-3 pl-9 text-xs text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400/50" /></div>}
          </div>
          {filtered.length === 0 ? (
            <div className="ns-panel-in mt-12 flex flex-col items-center rounded-2xl border border-dashed border-white/[0.1] bg-[#0e0c18]/70 px-6 py-16 text-center">
              <p className="text-sm font-medium text-white">{st.query ? "No matching projects" : "No projects yet"}</p>
              <p className="mt-1 text-xs text-zinc-400">{st.query ? "Try a different search term." : "Create your first project to organize Home, Pricing, and About pages."}</p>
              {!st.query && <button type="button" onClick={() => setSt((s) => ({ ...s, creating: true }))} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition hover:bg-violet-500"><FolderPlus className="h-4 w-4" />Create First Project</button>}
            </div>
          ) : <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((p) => <ProjectCard key={p.id} project={p} onRename={(renaming) => setSt((s) => ({ ...s, renaming }))} onDelete={(deleting) => setSt((s) => ({ ...s, deleting }))} />)}</section>}
        </div>
      </main>
      {st.creating && <CreateProjectModal onClose={() => setSt((s) => ({ ...s, creating: false }))} onCreate={async (n, d) => { await pr.create(n, d); setSt((s) => ({ ...s, creating: false })); }} />}
      {st.renaming && <RenameProjectModal project={st.renaming} onClose={() => setSt((s) => ({ ...s, renaming: null }))} onRename={async (id, n) => { await pr.rename(id, n); setSt((s) => ({ ...s, renaming: null })); }} />}
      {st.deleting && <DeleteProjectDialog project={st.deleting} onClose={() => setSt((s) => ({ ...s, deleting: null }))} onConfirm={async (id) => { await pr.remove(id); setSt((s) => ({ ...s, deleting: null })); }} />}
      <McpConnectModal open={st.mcp} onClose={() => setSt((s) => ({ ...s, mcp: false }))} />
      {pr.toast && <div className="ns-panel-in fixed right-4 bottom-20 z-50 rounded-xl border border-violet-400/25 bg-[#141224] px-4 py-2 text-xs text-white shadow-xl sm:right-5 sm:bottom-5">{pr.toast}</div>}
    </AppShell>
  );
}
