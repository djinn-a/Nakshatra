"use client";
// Single responsibility: Composition root for /templates Hub (Built-in + Custom templates, search, create, preview, use).
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutTemplate, Plus, Search } from "lucide-react";
import type { ProjectSummary, StudioTemplate } from "@/types";
import { McpConnectModal } from "@/components/mcp/mcp-connect-modal";
import { AppShell } from "@/components/shell/app-shell";
import { DashboardTopbar } from "@/components/shell/dashboard-topbar";
import { deleteTemplateApi } from "@/lib/client/templates-api";
import { CreateTemplateModal } from "./create-template-modal";
import { TemplateCard } from "./template-card";
import { TemplatePreviewModal } from "./template-preview-modal";
import { UseTemplateModal } from "./use-template-modal";
export function TemplatesShell({ initialTemplates, initialProjects, userEmail }: { initialTemplates: StudioTemplate[]; initialProjects: ProjectSummary[]; userEmail: string }) {
  const router = useRouter();
  const [templates, setTemplates] = useState(initialTemplates);
  const [st, setSt] = useState({ tab: "all" as "all" | "builtin" | "custom", query: "", creating: false, preview: null as StudioTemplate | null, using: null as StudioTemplate | null, mcp: false, palette: false, toast: null as string | null });
  const notify = (toast: string) => { setSt((s) => ({ ...s, toast })); window.setTimeout(() => setSt((s) => ({ ...s, toast: null })), 2200); };
  const visible = useMemo(() => templates.filter((t) => (st.tab === "all" || (st.tab === "builtin" ? t.isBuiltIn : !t.isBuiltIn)) && (!st.query.trim() || `${t.name} ${t.description}`.toLowerCase().includes(st.query.trim().toLowerCase()))), [templates, st.tab, st.query]);
  const onDelete = async (t: StudioTemplate) => { await deleteTemplateApi(t.id); setTemplates((p) => p.filter((x) => x.id !== t.id)); notify(`Deleted "${t.name}"`); };
  const commands = useMemo(() => [{ id: "new-tpl", label: "Create Custom Template", group: "Action", onSelect: () => setSt((s) => ({ ...s, creating: true })) }, { id: "go-projects", label: "Go to Projects", group: "Navigation", onSelect: () => router.push("/") }, { id: "go-library", label: "Browse Section Library", group: "Navigation", onSelect: () => router.push("/library") }], [router]);
  const tabCls = (on: boolean) => `rounded-lg px-2.5 py-1 text-xs font-medium transition ${on ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`;
  return (
    <AppShell activeNav="templates" userEmail={userEmail} commands={commands} paletteOpen={st.palette} onPaletteOpenChange={(palette) => setSt((s) => ({ ...s, palette }))} onSettingsClick={() => setSt((s) => ({ ...s, mcp: true }))} topbar={<DashboardTopbar onOpenPalette={() => setSt((s) => ({ ...s, palette: true }))} onOpenMcp={() => setSt((s) => ({ ...s, mcp: true }))} primaryAction={<button type="button" onClick={() => setSt((s) => ({ ...s, creating: true }))} className="inline-flex h-8.5 items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition hover:bg-violet-500"><Plus className="h-3.5 w-3.5" />New Template</button>} />}>
      <main className="ns-scroll flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><h1 className="text-xl font-semibold tracking-tight text-white">Templates</h1><p className="mt-1 text-xs text-zinc-400">Start pages from curated multi-section stacks or build &amp; reuse your own custom templates.</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl border border-white/[0.08] bg-white/[0.03] p-0.5"><button type="button" onClick={() => setSt((s) => ({ ...s, tab: "all" }))} className={tabCls(st.tab === "all")}>All</button><button type="button" onClick={() => setSt((s) => ({ ...s, tab: "builtin" }))} className={tabCls(st.tab === "builtin")}>Built-in</button><button type="button" onClick={() => setSt((s) => ({ ...s, tab: "custom" }))} className={tabCls(st.tab === "custom")}>My Templates</button></div>
              <div className="relative w-52"><Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" /><input value={st.query} onChange={(e) => setSt((s) => ({ ...s, query: e.target.value }))} placeholder="Search templates..." className="h-8.5 w-full rounded-xl border border-white/[0.09] bg-white/[0.03] pr-3 pl-9 text-xs text-white outline-none focus:border-violet-400/50" /></div>
            </div>
          </div>
          {visible.length === 0 ? <div className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-white/[0.1] bg-[#0e0c18]/70 px-6 py-14 text-center"><LayoutTemplate className="h-7 w-7 text-violet-400/70" /><p className="mt-3 text-sm font-medium text-white">No templates found</p><button type="button" onClick={() => setSt((s) => ({ ...s, creating: true }))} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"><Plus className="h-3.5 w-3.5" />Create Custom Template</button></div> : <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map((t) => <TemplateCard key={t.id} template={t} onPreview={(preview) => setSt((s) => ({ ...s, preview }))} onUse={(using) => setSt((s) => ({ ...s, using }))} onDelete={(x) => void onDelete(x)} />)}</section>}
        </div>
      </main>
      {st.creating && <CreateTemplateModal onClose={() => setSt((s) => ({ ...s, creating: false }))} onCreated={(t) => { setTemplates((p) => [t, ...p]); setSt((s) => ({ ...s, creating: false })); notify(`Created "${t.name}"`); }} />}
      {st.preview && <TemplatePreviewModal template={st.preview} onClose={() => setSt((s) => ({ ...s, preview: null }))} onUse={(using) => setSt((s) => ({ ...s, preview: null, using }))} />}
      {st.using && <UseTemplateModal template={st.using} projects={initialProjects} onClose={() => setSt((s) => ({ ...s, using: null }))} />}
      <McpConnectModal open={st.mcp} onClose={() => setSt((s) => ({ ...s, mcp: false }))} />
      {st.toast && <div className="ns-panel-in fixed right-4 bottom-20 z-50 rounded-xl border border-violet-400/25 bg-[#141224] px-4 py-2 text-xs text-white shadow-xl sm:right-5 sm:bottom-5">{st.toast}</div>}
    </AppShell>
  );
}
